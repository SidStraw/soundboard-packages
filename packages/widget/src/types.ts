export type Position =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'middle-center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export interface WidgetConfig {
  /**
   * 悬浮按钮的位置
   * @default 'bottom-right'
   */
  position?: Position;

  /**
   * iframe 的 URL
   * @default process.env.VITE_IFRAME_URL
   */
  iframeUrl?: string;

  /**
   * 传递给 iframe 内音效板的配置
   */
  soundboardConfig?: {
    title?: string;
    theme?: {
      primary?: string;
      background?: string;
      foreground?: string;
      [key: string]: string | undefined;
    };
    configUrl?: string;
    [key: string]: any;
  };
}

export interface WidgetInstance {
  /**
   * 打开悬浮面板
   */
  open: () => void;

  /**
   * 关闭悬浮面板
   */
  close: () => void;

  /**
   * 切换悬浮面板显示状态
   */
  toggle: () => void;

  /**
   * 销毁 widget 实例
   */
  destroy: () => void;

  /**
   * 更新配置并发送到 iframe
   */
  updateConfig: (config: WidgetConfig['soundboardConfig']) => void;
}
