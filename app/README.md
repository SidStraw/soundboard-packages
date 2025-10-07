# App - Playground

這是一個整合 `iframe-web` 的 playground 環境，用於測試和展示音效板功能。

## ✨ 特點

- 🚀 **無框架、無打包** - 使用原生 HTML/JavaScript
- 🎨 **動態配置** - 透過控制面板即時調整音效板配置
- 🔧 **環境變數支持** - 可透過配置部署不同內容的站點
- 📱 **響應式設計** - 支援桌面和移動端
- 🎯 **輕量級** - 快速啟動和測試

## 📁 目錄結構

```
app/
├── index.html       # 主入口（含 UI 控制面板）
├── config.js        # 配置管理腳本（支持動態更新）
├── .env.example     # 環境變數範例
├── package.json     # 基本配置
└── README.md        # 說明文件
```

## 🚀 使用方式

### 本地開發

```bash
# 從根目錄運行（會先自動構建 packages）
pnpm app:dev

# 或直接在 app 目錄運行
cd app
pnpm dev
```

啟動後訪問 http://localhost:3000

### 構建 packages

由於 app 依賴 `packages/iframe-web/dist`，啟動前需要確保 packages 已構建：

```bash
# 從根目錄構建所有 packages
pnpm build

# 或單獨構建 iframe-web
pnpm --filter @sid-soundboard/iframe-web build
```

## ⚙️ 配置方式

### 方式一：UI 控制面板（即時測試）

在瀏覽器中打開 playground 後，使用控制面板可以：

1. **修改音效板標題**
2. **調整主題色彩**（HSL 格式）
3. **指定配置 URL**
4. **選擇預設主題**（預設藍色 / 綠色 / 紫色 / 暗色）

點擊「🚀 套用配置」即可即時更新 iframe 中的音效板。

### 方式二：環境變數（部署配置）

1. 複製 `.env.example` 為 `.env`
2. 修改環境變數值：

```bash
# 音效板標題
SOUNDBOARD_TITLE=我的音效板

# 主題色彩 (HSL 格式)
SOUNDBOARD_PRIMARY=142 76% 36%

# 配置 URL (可選)
SOUNDBOARD_CONFIG_URL=/mock/list.json

# 主題預設 (default | green | purple | dark)
SOUNDBOARD_THEME=green
```

3. 重新啟動服務

**注意：** 環境變數需要在構建時注入到 `window.__ENV__` 對象中。

### 方式三：URL 參數（動態配置）

透過 URL 參數可以動態配置音效板：

```
http://localhost:3000/?title=我的音效板&theme=green
```

支援的參數：
- `title` - 音效板標題
- `primary` - 主題色彩（需 URL encode）
- `config_url` - 配置 URL
- `theme` - 主題預設（`default` | `green` | `purple` | `dark`）

範例：
```
# 綠色主題
http://localhost:3000/?theme=green

# 自訂標題和顏色
http://localhost:3000/?title=測試音效板&primary=262%2083%25%2058%25

# 指定配置 URL
http://localhost:3000/?config_url=/examples/config-simple.json
```

## 🎨 預設主題

### 預設藍色
```json
{
  "theme": {
    "primary": "221.2 83.2% 53.3%"
  }
}
```

### 綠色主題
```json
{
  "theme": {
    "primary": "142 76% 36%"
  }
}
```

### 紫色主題
```json
{
  "theme": {
    "primary": "262 83% 58%"
  }
}
```

### 暗色主題
```json
{
  "theme": {
    "primary": "217.2 91.2% 59.8%",
    "background": "222.2 84% 4.9%",
    "foreground": "210 40% 98%"
  }
}
```

## 🔧 進階使用

### 程式化配置

在 `config.js` 中可以直接調用配置函數：

```javascript
// 發送自訂配置
window.SOUNDBOARD_CONFIG.sendConfigToIframe({
  title: '自訂標題',
  theme: {
    primary: '220 90% 56%',
    background: '0 0% 100%'
  },
  groups: [
    {
      group_name: '音效組',
      voice_list: [
        { name: '音效1', path: '/sounds/sound1.mp3' }
      ]
    }
  ]
});

// 載入預設主題
window.SOUNDBOARD_CONFIG.loadPreset('green');
```

### 自訂預設主題

在 `config.js` 中的 `THEME_PRESETS` 對象可以添加自訂主題：

```javascript
const THEME_PRESETS = {
  custom: {
    title: '自訂主題',
    theme: {
      primary: '180 100% 50%',
      background: '0 0% 98%'
    }
  }
};
```

## 📦 部署

### 靜態託管服務

由於是純靜態站點，可以部署到：

- **Vercel**
- **Netlify**
- **GitHub Pages**
- **Cloudflare Pages**

### 部署步驟

1. **構建 packages**
```bash
pnpm build
```

2. **配置環境變數**

在各平台的環境變數設定中添加：
```
SOUNDBOARD_TITLE=生產環境音效板
SOUNDBOARD_THEME=default
```

3. **部署 app 目錄**

將 `app/` 目錄和 `packages/iframe-web/dist/` 一起部署。

4. **配置路徑**

確保 `index.html` 中的 iframe `src` 路徑正確：
```html
<iframe src="../packages/iframe-web/dist/index.html"></iframe>
```

### 環境變數注入

在構建腳本中注入環境變數到 HTML：

```bash
# 使用 envsubst 或類似工具
envsubst < index.html > index.prod.html
```

或在 HTML 中添加：
```html
<script>
  window.__ENV__ = {
    SOUNDBOARD_TITLE: '${SOUNDBOARD_TITLE}',
    SOUNDBOARD_PRIMARY: '${SOUNDBOARD_PRIMARY}',
    SOUNDBOARD_THEME: '${SOUNDBOARD_THEME}'
  };
</script>
```

## 🔗 整合 iframe-web

### postMessage 通訊

`config.js` 使用 postMessage API 與 iframe-web 通訊：

```javascript
iframe.contentWindow.postMessage({
  type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
  config: {
    title: '音效板標題',
    theme: { primary: '221.2 83.2% 53.3%' }
  }
}, '*');
```

### 配置格式

完整配置格式參考 `packages/iframe-web/public/examples/README.md`。

基本結構：
```typescript
{
  title?: string
  description?: string
  theme?: {
    primary?: string        // HSL 格式: "H S% L%"
    background?: string
    foreground?: string
    // ... 更多主題選項
  }
  groups?: Array<{
    group_name: string
    group_description: string
    voice_list: Array<{
      name: string
      path: string
      iconPath?: string
    }>
  }>
}
```

## 📚 相關文件

- [iframe-web README](../packages/iframe-web/README.md)
- [iframe-web 配置範例](../packages/iframe-web/public/examples/README.md)
- [iframe-web 父頁面範例](../packages/iframe-web/public/examples/parent-page.html)

## 💡 常見問題

### Q: 為什麼 iframe 顯示空白？

A: 確認 `packages/iframe-web/dist` 目錄存在且包含構建產物。運行：
```bash
pnpm --filter @sid-soundboard/iframe-web build
```

### Q: 如何修改預設音效數據？

A: 修改 `packages/iframe-web/public/mock/list.json` 或通過配置指定其他 URL。

### Q: 如何添加新的主題預設？

A: 在 `config.js` 的 `THEME_PRESETS` 對象中添加新主題，並在 `index.html` 中添加對應按鈕。

### Q: URL 參數不生效？

A: 確認參數名稱正確，且特殊字符已 URL encode（如 `%` → `%25`）。

## 🎯 快速測試

```bash
# 1. 安裝依賴
pnpm install

# 2. 構建 iframe-web
pnpm --filter @sid-soundboard/iframe-web build

# 3. 啟動 playground
pnpm app:dev

# 4. 訪問 http://localhost:3000
```

開始測試不同的配置和主題！
