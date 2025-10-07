// 配置管理脚本
// 支持通过环境变量和动态配置调整 iframe-web 的呈现

// 环境变量读取（可以在部署时注入）
const ENV = {
    // 从环境变量或 URL 参数读取配置
    TITLE: getEnvVar('SOUNDBOARD_TITLE') || '互動式語音按鈕',
    PRIMARY_COLOR: getEnvVar('SOUNDBOARD_PRIMARY') || '221.2 83.2% 53.3%',
    CONFIG_URL: getEnvVar('SOUNDBOARD_CONFIG_URL') || '',
    THEME_PRESET: getEnvVar('SOUNDBOARD_THEME') || 'default'
};

// 预设主题配置
const THEME_PRESETS = {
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
};

// 从环境变量或 URL 参数获取配置
function getEnvVar(name) {
    // 优先从 URL 参数读取
    const urlParams = new URLSearchParams(window.location.search);
    const urlValue = urlParams.get(name.toLowerCase().replace('soundboard_', ''));
    if (urlValue) return urlValue;

    // 从 window 对象读取（可以在构建时注入）
    if (window.__ENV__ && window.__ENV__[name]) {
        return window.__ENV__[name];
    }

    return null;
}

// 发送配置到 iframe
function sendConfigToIframe(config) {
    const iframe = document.getElementById('soundboard-iframe');

    if (!iframe || !iframe.contentWindow) {
        console.error('Iframe not ready');
        return;
    }

    // 等待 iframe 加载完成
    if (iframe.contentDocument && iframe.contentDocument.readyState === 'complete') {
        iframe.contentWindow.postMessage({
            type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
            config: config
        }, '*');
        console.log('Config sent to iframe:', config);
    } else {
        iframe.addEventListener('load', () => {
            iframe.contentWindow.postMessage({
                type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
                config: config
            }, '*');
            console.log('Config sent to iframe:', config);
        });
    }
}

// 从表单读取配置并更新
window.updateConfig = function() {
    const title = document.getElementById('title-input').value;
    const primary = document.getElementById('primary-input').value;
    const configUrl = document.getElementById('config-url-input').value;

    const config = {
        title: title || '互動式語音按鈕',
        theme: {
            primary: primary || '221.2 83.2% 53.3%'
        }
    };

    // 如果指定了配置 URL，添加到配置中
    if (configUrl) {
        config.configUrl = configUrl;
    }

    sendConfigToIframe(config);
};

// 加载预设配置
window.loadPreset = function(presetName) {
    const preset = THEME_PRESETS[presetName];

    if (!preset) {
        console.error('Unknown preset:', presetName);
        return;
    }

    // 更新表单显示
    document.getElementById('title-input').value = preset.title;
    document.getElementById('primary-input').value = preset.theme.primary;

    // 发送完整配置到 iframe
    sendConfigToIframe(preset);
};

// 初始化：根据环境变量加载配置
function init() {
    console.log('Initializing with environment:', ENV);

    // 如果指定了主题预设，加载预设配置
    if (ENV.THEME_PRESET && THEME_PRESETS[ENV.THEME_PRESET]) {
        loadPreset(ENV.THEME_PRESET);
    } else {
        // 否则使用环境变量中的配置
        const config = {
            title: ENV.TITLE,
            theme: {
                primary: ENV.PRIMARY_COLOR
            }
        };

        if (ENV.CONFIG_URL) {
            config.configUrl = ENV.CONFIG_URL;
        }

        // 更新表单显示
        document.getElementById('title-input').value = ENV.TITLE;
        document.getElementById('primary-input').value = ENV.PRIMARY_COLOR;
        if (ENV.CONFIG_URL) {
            document.getElementById('config-url-input').value = ENV.CONFIG_URL;
        }

        // 延迟发送配置，确保 iframe 已加载
        setTimeout(() => {
            sendConfigToIframe(config);
        }, 1000);
    }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// 导出配置对象供其他脚本使用
window.SOUNDBOARD_CONFIG = {
    ENV,
    THEME_PRESETS,
    sendConfigToIframe,
    updateConfig: window.updateConfig,
    loadPreset: window.loadPreset
};
