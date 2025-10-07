# Soundboard 配置範例

這個目錄包含了 Soundboard 的各種配置範例和使用說明。

## 📁 檔案說明

### 配置範例

1. **config-simple.json** - 簡單配置
   - 僅包含標題
   - 適合快速開始使用

2. **config-full.json** - 完整配置
   - 包含所有可用的配置選項
   - 展示完整的主題自訂
   - 適合深度客製化

3. **config-with-data.json** - 內嵌數據配置
   - 直接在配置中提供音效數據
   - 不需要額外的 API 請求
   - 適合靜態部署

4. **parent-page.html** - 父頁面整合範例
   - 展示如何在 iframe 中嵌入 Soundboard
   - 展示如何透過 postMessage 傳遞配置
   - 展示動態更新主題

## 🚀 使用方式

### 方式一：使用環境變數

在 `.env` 檔案中設定配置 URL：

```bash
VITE_CONFIG_URL=/examples/config-simple.json
```

然後啟動開發伺服器：

```bash
npm run dev
```

### 方式二：透過 postMessage（推薦用於 iframe）

在父頁面中透過 postMessage 發送配置：

```javascript
const iframe = document.getElementById('soundboard-iframe');

const config = {
  title: "我的音效板",
  theme: {
    primary: "220 90% 56%"
  },
  groups: [
    {
      group_name: "音效組",
      group_description: "音效說明",
      voice_list: [
        { name: "音效1", path: "/sounds/sound1.mp3" }
      ]
    }
  ]
};

iframe.contentWindow.postMessage({
  type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
  config: config
}, '*');
```

#### 查看範例父頁面

訪問 `/examples/parent-page.html` 查看完整的整合範例。

### 方式三：直接訪問（使用預設配置）

直接訪問根路徑，會使用預設的 `/mock/list.json` 作為數據源。

## 📝 配置格式說明

### 完整配置結構

```typescript
{
  // 頁面元資料
  title?: string                  // 頁面標題
  description?: string            // 頁面描述

  // 主題配置（使用 HSL 色彩空間）
  theme?: {
    primary?: string              // 主色調 (例: "220 90% 56%")
    primaryForeground?: string    // 主色調前景色
    background?: string           // 背景色
    foreground?: string           // 前景色
    muted?: string               // 靜音色
    mutedForeground?: string     // 靜音前景色
    card?: string                // 卡片背景色
    cardForeground?: string      // 卡片前景色
    popover?: string             // 彈出視窗背景色
    popoverForeground?: string   // 彈出視窗前景色
    border?: string              // 邊框色
    input?: string               // 輸入框邊框色
    accent?: string              // 強調色
    accentForeground?: string    // 強調色前景色
    destructive?: string         // 破壞性操作色
    destructiveForeground?: string // 破壞性操作前景色
    ring?: string                // 焦點環色
    radius?: string              // 圓角大小 (例: "0.5rem")
  }

  // 音效群組數據
  groups?: Array<{
    group_name: string
    group_description: string
    voice_list: Array<{
      name: string
      path: string
      iconPath?: string
      description?: string
    }>
  }>
}
```

### 主題色彩格式

主題色彩使用 HSL 格式，不需要 `hsl()` 包裝：

- ✅ 正確：`"220 90% 56%"`
- ❌ 錯誤：`"hsl(220, 90%, 56%)"`

這個格式允許 CSS 變數和 Tailwind 正確處理透明度。

## 🎨 常用主題範例

### 藍色主題（預設）

```json
{
  "theme": {
    "primary": "221.2 83.2% 53.3%",
    "primaryForeground": "210 40% 98%"
  }
}
```

### 綠色主題

```json
{
  "theme": {
    "primary": "142 76% 36%",
    "primaryForeground": "355.7 100% 97.3%"
  }
}
```

### 暗色主題

```json
{
  "theme": {
    "primary": "217.2 91.2% 59.8%",
    "background": "222.2 84% 4.9%",
    "foreground": "210 40% 98%",
    "card": "222.2 84% 4.9%",
    "border": "217.2 32.6% 17.5%"
  }
}
```

## 🔧 進階使用

### 動態更新配置

即使 Soundboard 已經初始化，您仍然可以隨時透過 postMessage 更新配置：

```javascript
// 更新主題
iframe.contentWindow.postMessage({
  type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
  config: {
    theme: {
      primary: "142 76% 36%"  // 切換到綠色主題
    }
  }
}, '*');

// 更新數據
iframe.contentWindow.postMessage({
  type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
  config: {
    groups: [/* 新的數據 */]
  }
}, '*');
```

## 📚 更多資源

- [Tailwind CSS Colors](https://tailwindcss.com/docs/customizing-colors)
- [HSL Color Picker](https://hslpicker.com/)
- [PostMessage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

## 💡 提示

1. 在生產環境中，建議使用具體的 origin 而不是 `'*'` 來提高安全性
2. 主題色彩的 HSL 值會自動套用到 CSS 變數中
3. 配置會經過 Zod 驗證，確保格式正確
4. 支援在 iframe 中運行或獨立運行
