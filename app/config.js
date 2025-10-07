// 配置文件 - 仅包含配置数据，无业务逻辑
// 可以在部署时替换此文件以修改配置

window.APP_CONFIG = {
    // 预设主题配置
    themes: {
        default: {
            title: '互動式語音按鈕',
            theme: {
                primary: '221.2 83.2% 53.3%',
                primaryForeground: '210 40% 98%'
            }
        },
        green: {
            title: '綠色主題音效板',
            theme: {
                primary: '142 76% 36%',
                primaryForeground: '355.7 100% 97.3%',
                background: '0 0% 100%',
                foreground: '240 10% 3.9%'
            }
        },
        purple: {
            title: '紫色主題音效板',
            theme: {
                primary: '262 83% 58%',
                primaryForeground: '210 40% 98%',
                background: '0 0% 100%',
                foreground: '240 10% 3.9%'
            }
        },
        dark: {
            title: '暗色主題音效板',
            theme: {
                primary: '217.2 91.2% 59.8%',
                background: '222.2 84% 4.9%',
                foreground: '210 40% 98%',
                card: '222.2 84% 4.9%',
                cardForeground: '210 40% 98%',
                border: '217.2 32.6% 17.5%',
                muted: '217.2 32.6% 17.5%',
                mutedForeground: '215 20.2% 65.1%'
            }
        }
    },

    // 默认配置
    defaults: {
        title: '互動式語音按鈕',
        primaryColor: '221.2 83.2% 53.3%',
        configUrl: '',
        themePreset: 'default'
    }
};
