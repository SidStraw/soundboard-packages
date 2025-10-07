# @sid-soundboard/widget

可嵌入的音效板悬浮窗组件。

## 特性

- 🎯 **可拖拽悬浮按钮** - 支持 9 个初始位置选项
- 🎨 **使用 Floating UI** - 智能定位，自动避让边界
- 🔄 **iframe 持久化** - 切换显示状态时不移除 DOM
- 📡 **postMessage 通信** - 动态更新音效板配置
- 📱 **响应式设计** - 适配桌面和移动端
- ⚡ **轻量级** - ESM 和 UMD 双格式支持

## 安装

```bash
pnpm add @sid-soundboard/widget react react-dom
```

## 使用方式

### 基本用法

```typescript
import { createSoundboardWidget } from '@sid-soundboard/widget';
import '@sid-soundboard/widget/dist/widget.css';

const widget = createSoundboardWidget({
  position: 'bottom-right',
  iframeUrl: 'https://your-soundboard-url.com',
});
```

### 配置选项

```typescript
interface WidgetConfig {
  // 悬浮按钮位置（可选，默认 'bottom-right'）
  position?:
    | 'top-left' | 'top-center' | 'top-right'
    | 'middle-left' | 'middle-center' | 'middle-right'
    | 'bottom-left' | 'bottom-center' | 'bottom-right';

  // iframe URL（可选，默认使用环境变量 VITE_IFRAME_URL）
  iframeUrl?: string;

  // 传递给音效板的配置（可选）
  soundboardConfig?: {
    title?: string;
    theme?: {
      primary?: string;
      background?: string;
      // ... 更多主题选项
    };
    // ... 更多配置
  };
}
```

### API 方法

```typescript
const widget = createSoundboardWidget(config);

// 打开面板
widget.open();

// 关闭面板
widget.close();

// 切换面板显示状态
widget.toggle();

// 更新配置（发送到 iframe）
widget.updateConfig({
  title: '新标题',
  theme: { primary: '142 76% 36%' }
});

// 销毁 widget 实例
widget.destroy();
```

## 使用示例

### 示例 1: 基本用法

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="node_modules/@sid-soundboard/widget/dist/widget.css">
</head>
<body>
  <script type="module">
    import { createSoundboardWidget } from '@sid-soundboard/widget';

    const widget = createSoundboardWidget({
      position: 'bottom-right',
      iframeUrl: 'http://localhost:5173',
    });
  </script>
</body>
</html>
```

### 示例 2: 自定义配置

```typescript
const widget = createSoundboardWidget({
  position: 'top-right',
  iframeUrl: 'https://soundboard.example.com',
  soundboardConfig: {
    title: '我的音效板',
    theme: {
      primary: '142 76% 36%',  // 绿色主题
      background: '0 0% 100%',
    },
  },
});
```

### 示例 3: 动态更新

```typescript
const widget = createSoundboardWidget();

// 点击按钮切换主题
document.getElementById('theme-btn').addEventListener('click', () => {
  widget.updateConfig({
    theme: {
      primary: '262 83% 58%',  // 紫色主题
    },
  });
});
```

## 在 app 中集成

```html
<!-- app/index.html -->
<script type="module">
  import { createSoundboardWidget } from '../packages/widget/dist/widget.es.js';

  const widget = createSoundboardWidget({
    position: 'bottom-right',
    iframeUrl: 'http://localhost:5173/index.html',
    soundboardConfig: {
      title: '测试音效板',
    },
  });

  // 全局暴露以便调试
  window.soundboardWidget = widget;
</script>
```

## 构建

```bash
# 开发模式
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 构建产物

```
dist/
├── widget.es.js      # ESM 格式（~917KB）
├── widget.umd.js     # UMD 格式（~557KB）
└── widget.css        # 样式文件（~1.4KB）
```

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **@floating-ui/react** - 悬浮定位
- **Vite** - 构建工具（Library Mode）

## 浏览器支持

支持所有现代浏览器的最新版本：
- Chrome
- Firefox
- Safari
- Edge

## License

Private
