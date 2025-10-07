# App - Playground

這是一個簡單的 playground 環境，用於測試 `iframe-web` 和 `widget` 套件。

## 特點

- 🚀 無框架、無打包 - 使用原生 HTML/JavaScript
- 🔧 環境變數支持 - 可透過配置部署不同內容的站點
- 🎯 輕量級 - 快速啟動和測試

## 使用方式

### 本地開發

```bash
# 從根目錄運行
pnpm app:dev

# 或直接在 app 目錄運行
cd app
pnpm dev
```

啟動後訪問 http://localhost:3000

### 環境變數配置

1. 複製 `.env.example` 為 `.env`
2. 修改環境變數值
3. 重新啟動服務

### 部署

由於是純靜態站點，可以部署到任何靜態託管服務：

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

通過各平台的環境變數功能配置不同的站點內容。

## 整合 Packages

在 `index.html` 中可以透過以下方式載入其他套件：

```html
<!-- 方式 1: 使用 iframe 載入 iframe-web -->
<iframe src="../packages/iframe-web/dist/index.html"></iframe>

<!-- 方式 2: 使用 script 載入 widget -->
<script type="module" src="../packages/widget/dist/widget.js"></script>
```

## 目錄結構

```
app/
├── index.html      # 主入口
├── .env.example    # 環境變數範例
├── package.json    # 基本配置
└── README.md       # 說明文件
```
