# 互動式音效板 (Interactive Soundboard)

基於 React + TypeScript + Vite 構建的可配置音效板應用。

## 特性

- 🎵 支援多個音效群組管理
- 🎨 可自訂主題配色
- ⚙️ 靈活的配置方式（環境變數、postMessage）
- 🔄 支援音效重疊播放或單一播放模式
- 🔁 支援單曲循環
- 📱 響應式設計，支援手機和桌面
- 🖼️ 可嵌入 iframe 使用
- ✅ 完整的單元測試覆蓋

## 快速開始

### 安裝依賴

```bash
pnpm install
# 或
npm install
```

### 開發模式

```bash
npm run dev
```

應用將在 `http://localhost:5173` 啟動。

### 構建生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 環境配置

### 使用環境變數

專案提供了多個 `.env` 檔案範例：

```bash
# 使用本地配置（預設）
npm run dev  # 自動讀取 .env.local

# 使用簡單配置
cp .env.simple .env.local
npm run dev
```

### 環境變數

#### `VITE_CONFIG_URL`

指定配置檔案的 URL 或路徑。

```bash
# 本地檔案
VITE_CONFIG_URL=/examples/config-full.json

# 遠端 URL
VITE_CONFIG_URL=https://api.example.com/config.json

# 空值（使用預設 /mock/list.json）
VITE_CONFIG_URL=
```

詳細說明請參閱 [.env.README.md](.env.README.md)。

## 配置方式

### 方式一：環境變數（推薦用於開發）

在 `.env.local` 中設定：

```env
VITE_CONFIG_URL=/examples/config-full.json
```

### 方式二：postMessage（推薦用於 iframe）

在父頁面中發送配置：

```javascript
const iframe = document.querySelector('#soundboard-iframe')

iframe.contentWindow.postMessage({
  type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
  config: {
    title: '我的音效板',
    theme: {
      primary: '220 90% 56%',
      background: '0 0% 100%',
    },
    groups: [
      {
        group_name: '音效組',
        group_description: '音效說明',
        voice_list: [
          { name: '音效1', path: '/sounds/sound1.mp3' }
        ]
      }
    ]
  }
}, '*')
```

查看完整範例：`/public/examples/parent-page.html`

## 配置格式

詳細的配置選項和範例請參閱 [/public/examples/README.md](public/examples/README.md)。

### 基本配置

```json
{
  "title": "我的音效板",
  "description": "音效板描述",
  "theme": {
    "primary": "220 90% 56%",
    "background": "0 0% 100%"
  },
  "groups": [
    {
      "group_name": "音效組",
      "group_description": "音效說明",
      "voice_list": [
        {
          "name": "音效1",
          "path": "/sounds/sound1.mp3"
        }
      ]
    }
  ]
}
```

### 配置範例

- `config-simple.json` - 最簡配置
- `config-full.json` - 完整配置（含主題）
- `config-with-data.json` - 內嵌數據

## 測試

```bash
# 運行測試
npm test

# UI 測試模式
npm run test:ui

# 測試覆蓋率
npm run test:coverage
```

當前測試覆蓋：
- ✅ Schema 驗證 (25 tests)
- ✅ Store 邏輯 (17 tests)
- ✅ UI 組件 (15 tests)
- **總計：57 tests**

## 程式碼品質

```bash
# ESLint 檢查
npm run lint

# TypeScript 型別檢查
npx tsc -b --noEmit

# 全部檢查（lint + type-check + tests）
npm run lint && npx tsc -b --noEmit && npm test -- --run
```

## 專案結構

```
soundboard-web/
├── public/
│   ├── examples/           # 配置範例和父頁面
│   │   ├── config-simple.json
│   │   ├── config-full.json
│   │   ├── config-with-data.json
│   │   ├── parent-page.html
│   │   └── README.md
│   └── mock/              # 測試數據
├── src/
│   ├── components/        # React 組件
│   │   ├── ui/           # UI 基礎組件
│   │   ├── voice-button.tsx
│   │   ├── soundboard-group.tsx
│   │   └── player-bar.tsx
│   ├── lib/              # 核心邏輯
│   │   ├── schema.ts     # Zod 驗證 schema
│   │   ├── store.ts      # Zustand 狀態管理
│   │   └── utils.ts
│   ├── test/             # 測試設置
│   ├── App.tsx           # 主應用
│   └── main.tsx          # 入口（含 postMessage 邏輯）
├── .env.example          # 環境變數範本
├── .env.local            # 本地開發配置（不提交）
└── .env.simple           # 簡單配置範例
```

## 技術棧

- **框架**: React 19 + TypeScript
- **構建工具**: Vite 7
- **狀態管理**: Zustand
- **驗證**: Zod
- **樣式**: Tailwind CSS + Radix UI
- **測試**: Vitest + Testing Library
- **Lint**: ESLint + TypeScript ESLint

## 瀏覽器支援

支援所有現代瀏覽器（Chrome, Firefox, Safari, Edge）的最新版本。
