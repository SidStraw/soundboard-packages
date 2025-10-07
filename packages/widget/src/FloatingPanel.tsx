import { useRef, useEffect } from 'react';
import { useFloating, offset, flip, shift } from '@floating-ui/react';
import type { WidgetConfig } from './types';

interface FloatingPanelProps {
  isOpen: boolean;
  referenceElement: HTMLElement | null;
  iframeUrl: string;
  soundboardConfig?: WidgetConfig['soundboardConfig'];
}

export function FloatingPanel({
  isOpen,
  referenceElement,
  iframeUrl,
  soundboardConfig,
}: FloatingPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const { refs, floatingStyles } = useFloating({
    placement: 'top',
    middleware: [
      offset(10),
      flip(),
      shift({ padding: 10 }),
    ],
    elements: {
      reference: referenceElement,
    },
  });

  // Send config to iframe via postMessage
  useEffect(() => {
    if (!iframeRef.current || !soundboardConfig || !isOpen) return;

    const sendConfig = () => {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          {
            type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
            config: soundboardConfig,
          },
          '*'
        );
        console.log('[Widget] Config sent to iframe:', soundboardConfig);
      }
    };

    // Try sending immediately
    sendConfig();

    // Also send when iframe loads
    const iframe = iframeRef.current;
    iframe.addEventListener('load', sendConfig);

    return () => {
      iframe.removeEventListener('load', sendConfig);
    };
  }, [soundboardConfig, isOpen]);

  return (
    <div
      ref={refs.setFloating}
      className="soundboard-widget-panel"
      style={{
        ...floatingStyles,
        display: isOpen ? 'block' : 'none',
      }}
    >
      <iframe
        ref={iframeRef}
        src={iframeUrl}
        className="soundboard-widget-iframe"
        title="Soundboard"
        allow="autoplay"
      />
    </div>
  );
}
