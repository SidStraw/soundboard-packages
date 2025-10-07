import { createRoot, Root } from 'react-dom/client';
import { createElement, createRef } from 'react';
import { SoundboardWidget } from './SoundboardWidget';
import type { WidgetConfig, WidgetInstance } from './types';
import './styles.css';

// Default iframe URL from environment variable or fallback
const DEFAULT_IFRAME_URL =
  (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_IFRAME_URL) ||
  'http://localhost:5173/index.html';

/**
 * Create a soundboard widget instance
 * @param config Widget configuration
 * @returns Widget instance with control methods
 */
export function createSoundboardWidget(config: WidgetConfig = {}): WidgetInstance {
  const {
    position = 'bottom-right',
    iframeUrl = DEFAULT_IFRAME_URL,
    soundboardConfig,
  } = config;

  // Create container element
  const container = document.createElement('div');
  container.className = 'soundboard-widget-container';
  document.body.appendChild(container);

  // Create ref for widget instance
  const widgetRef = createRef<WidgetInstance>();

  // Render React component
  const root: Root = createRoot(container);
  root.render(
    createElement(SoundboardWidget, {
      ref: widgetRef,
      config: {
        position,
        iframeUrl,
        soundboardConfig,
      },
    })
  );

  // Return control API
  return {
    open: () => widgetRef.current?.open(),
    close: () => widgetRef.current?.close(),
    toggle: () => widgetRef.current?.toggle(),
    destroy: () => {
      root.unmount();
      container.remove();
    },
    updateConfig: (newConfig) => {
      widgetRef.current?.updateConfig(newConfig);
    },
  };
}

// Export types
export type { WidgetConfig, WidgetInstance, Position } from './types';
