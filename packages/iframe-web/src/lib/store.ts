import { create } from "zustand"
import { type Voice, type Group, type SoundboardConfig, soundboardSchema } from "./schema"

interface SoundboardState {
  // State
  config: SoundboardConfig | null
  groups: Group[]
  activeAudioInstances: HTMLAudioElement[]
  currentTrack: Voice | null
  currentTime: number
  duration: number
  isSingleLoopEnabled: boolean
  isOverlapEnabled: boolean
  isLoading: boolean
  error: string | null

  // Actions
  setConfig: (config: SoundboardConfig) => void
  fetchData: () => Promise<void>
  playSound: (voice: Voice) => void
  playRandom: () => void
  stopAllSounds: () => void
  toggleSingleLoop: () => void
  toggleOverlap: () => void
  seekCurrentTrack: (time: number) => void
}

export const useSoundboardStore = create<SoundboardState>((set, get) => ({
  // Initial state
  config: null,
  groups: [],
  activeAudioInstances: [],
  currentTrack: null,
  currentTime: 0,
  duration: 0,
  isSingleLoopEnabled: false,
  isOverlapEnabled: true,
  isLoading: false,
  error: null,

  // Set configuration
  setConfig: (config: SoundboardConfig) => {
    set({ config })

    // If config has groups directly, use them
    if (config?.groups && config.groups.length > 0) {
      set({ groups: config.groups, isLoading: false })
    }
  },

  // Fetch and validate data from API
  fetchData: async () => {
    set({ isLoading: true, error: null })

    try {
      const response = await fetch('/mock/list.json')
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const validatedData = soundboardSchema.parse(data)

      set({
        groups: validatedData.groups,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "載入音頻數據失敗",
        isLoading: false,
      })
    }
  },

  // Core play function
  playSound: (voice: Voice) => {
    const state = get()

    // Stop all if overlap is disabled
    if (!state.isOverlapEnabled) {
      state.stopAllSounds()
    }

    // Set as current track
    set({ currentTrack: voice, currentTime: 0, duration: 0 })

    try {
      const audio = new Audio(voice.path)
      audio.loop = state.isSingleLoopEnabled

      // Event listeners
      audio.addEventListener("loadedmetadata", () => {
        set({ duration: audio.duration })
      })

      audio.addEventListener("timeupdate", () => {
        const currentState = get()
        if (currentState.currentTrack === voice) {
          set({ currentTime: audio.currentTime })
        }
      })

      audio.addEventListener("ended", () => {
        const currentState = get()
        const newInstances = currentState.activeAudioInstances.filter((a) => a !== audio)
        set({ activeAudioInstances: newInstances })

        // Clear current track if this was the current one
        if (currentState.currentTrack === voice) {
          set({ currentTrack: null, currentTime: 0, duration: 0 })
        }
      })

      audio.addEventListener("error", (e) => {
        console.error("Audio failed to load:", voice.path, e)
        const currentState = get()
        
        // Remove from active instances
        const newInstances = currentState.activeAudioInstances.filter((a) => a !== audio)
        set({ 
          activeAudioInstances: newInstances,
          error: `無法播放 "${voice.name}"`
        })

        // Clear current track if this was the current one
        if (currentState.currentTrack === voice) {
          set({ currentTrack: null, currentTime: 0, duration: 0 })
        }
      })

      // Add to active instances
      set({
        activeAudioInstances: [...state.activeAudioInstances, audio],
      })

      // Start playback
      audio.play().catch((error) => {
        console.error("Play failed:", error)
        if (error.name === 'NotAllowedError') {
          set({ error: "需要用戶互動才能播放音頻" })
        } else {
          set({ error: `播放失敗: ${voice.name}` })
        }
      })

    } catch (error) {
      console.error("Failed to create audio:", error)
      set({
        error: "音訊播放失敗，請檢查音頻文件路徑",
        currentTrack: null,
        currentTime: 0,
        duration: 0,
      })
    }
  },

  // Play random sound
  playRandom: () => {
    const { groups } = get()
    const allVoices = groups.flatMap((group) => group.voice_list)

    if (allVoices.length > 0) {
      const randomVoice = allVoices[Math.floor(Math.random() * allVoices.length)]
      get().playSound(randomVoice)
    }
  },

  // Stop all audio
  stopAllSounds: () => {
    const { activeAudioInstances } = get()

    activeAudioInstances.forEach((audio) => {
      audio.pause()
      audio.currentTime = 0
    })

    set({
      activeAudioInstances: [],
      currentTrack: null,
      currentTime: 0,
      duration: 0,
    })
  },

  // Toggle single loop
  toggleSingleLoop: () => {
    const state = get()
    const newLoopState = !state.isSingleLoopEnabled

    // Update all active audio instances
    state.activeAudioInstances.forEach((audio) => {
      audio.loop = newLoopState
    })

    set({ isSingleLoopEnabled: newLoopState })
  },

  // Toggle overlap mode
  toggleOverlap: () => {
    set((state) => ({ isOverlapEnabled: !state.isOverlapEnabled }))
  },

  // Seek current track
  seekCurrentTrack: (time: number) => {
    const { activeAudioInstances, currentTrack } = get()

    if (currentTrack) {
      // Find the audio instance for current track
      const currentAudio = activeAudioInstances.find(
        (audio) => audio.src === currentTrack.path
      )

      if (currentAudio) {
        currentAudio.currentTime = time
        set({ currentTime: time })
      }
    }
  },
}))
