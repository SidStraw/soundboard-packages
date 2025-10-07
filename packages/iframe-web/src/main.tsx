import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { useSoundboardStore } from './lib/store'
import { configSchema, messageEventSchema } from './lib/schema'

// Check if running in iframe
const isInIframe = window.self !== window.top

// Flag to track if app has been rendered
let hasRendered = false

// Function to render the app
function renderApp() {
  if (hasRendered) return
  hasRendered = true

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

// Function to apply theme
function applyTheme(theme?: Record<string, string | undefined>) {
  if (!theme) return

  const root = document.documentElement
  Object.entries(theme).forEach(([key, value]) => {
    if (value && typeof value === 'string') {
      // Convert camelCase to kebab-case for CSS variables
      const cssVarName = key.replace(/([A-Z])/g, '-$1').toLowerCase()
      root.style.setProperty(`--${cssVarName}`, value)
    }
  })
}

// Function to load config from URL
async function loadConfigFromUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      console.warn(`Failed to fetch config from ${url}: ${response.status}`)
      return false
    }

    const data = await response.json()
    const validatedConfig = configSchema.parse(data)

    if (validatedConfig) {
      // Apply theme
      applyTheme(validatedConfig.theme)

      // Set config in store
      useSoundboardStore.getState().setConfig(validatedConfig)

      // Update document title if provided
      if (validatedConfig.title) {
        document.title = validatedConfig.title
      }

      // Render app
      renderApp()
      return true
    }

    return false
  } catch (error) {
    console.warn('Failed to load or validate config:', error)
    return false
  }
}

// Handle postMessage events
function handleMessage(event: MessageEvent) {
  try {
    // Validate message structure
    const validatedMessage = messageEventSchema.parse(event.data)

    if (validatedMessage.type === 'SID_SOUNDBOARD_UPDATE_CONFIG') {
      const config = validatedMessage.config

      if (config) {
        // Apply theme
        applyTheme(config.theme)

        // Set config in store
        useSoundboardStore.getState().setConfig(config)

        // Update document title if provided
        if (config.title) {
          document.title = config.title
        }

        // Render app if not already rendered
        renderApp()
      }
    }
  } catch {
    // Silently ignore invalid messages
    // This prevents console spam from other postMessage events
  }
}

// Initialize the application
async function init() {
  // Listen for postMessage events
  window.addEventListener('message', handleMessage)

  // Try to load config from environment variable
  const configUrl = import.meta.env.VITE_CONFIG_URL

  if (configUrl) {
    const loaded = await loadConfigFromUrl(configUrl)
    if (loaded) {
      console.log('Config loaded from VITE_CONFIG_URL')
      return
    }
  }

  // If not in iframe and no config URL, use default behavior
  if (!isInIframe) {
    console.log('Not in iframe, using default configuration')
    // Set empty config to trigger default fetchData
    useSoundboardStore.getState().setConfig({})
    renderApp()
    return
  }

  // Wait for config from parent via postMessage
  console.log('Waiting for config from parent via postMessage...')
}

// Start initialization
init()
