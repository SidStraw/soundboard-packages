import { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { FloatingButton } from './FloatingButton';
import { FloatingPanel } from './FloatingPanel';
import type { WidgetConfig, WidgetInstance } from './types';

interface SoundboardWidgetProps {
  config: Required<Pick<WidgetConfig, 'position' | 'iframeUrl'>> & Pick<WidgetConfig, 'soundboardConfig'>;
}

export const SoundboardWidget = forwardRef<WidgetInstance, SoundboardWidgetProps>(
  ({ config }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [soundboardConfig, setSoundboardConfig] = useState(config.soundboardConfig);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useImperativeHandle(ref, () => ({
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((prev) => !prev),
      destroy: () => {
        // Cleanup handled by parent
      },
      updateConfig: (newConfig) => {
        setSoundboardConfig(newConfig);
      },
    }));

    return (
      <>
        <div ref={(el) => {
          if (el && el.firstChild) {
            buttonRef.current = el.firstChild as HTMLButtonElement;
          }
        }}>
          <FloatingButton
            position={config.position}
            isOpen={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          />
        </div>

        <FloatingPanel
          isOpen={isOpen}
          referenceElement={buttonRef.current}
          iframeUrl={config.iframeUrl}
          soundboardConfig={soundboardConfig}
        />
      </>
    );
  }
);

SoundboardWidget.displayName = 'SoundboardWidget';
