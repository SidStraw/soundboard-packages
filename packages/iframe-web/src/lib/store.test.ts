import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { useSoundboardStore } from './store'
import type { SoundboardConfig, Voice } from './schema'

// Mock fetch
global.fetch = vi.fn()

describe('useSoundboardStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useSoundboardStore.setState({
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
    })
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const state = useSoundboardStore.getState()

      expect(state.config).toBeNull()
      expect(state.groups).toEqual([])
      expect(state.activeAudioInstances).toEqual([])
      expect(state.currentTrack).toBeNull()
      expect(state.currentTime).toBe(0)
      expect(state.duration).toBe(0)
      expect(state.isSingleLoopEnabled).toBe(false)
      expect(state.isOverlapEnabled).toBe(true)
      expect(state.isLoading).toBe(false)
      expect(state.error).toBeNull()
    })
  })

  describe('setConfig', () => {
    it('should set config with groups data', () => {
      const config: SoundboardConfig = {
        groups: [
          {
            group_name: 'Test Group',
            group_description: 'Test Description',
            voice_list: [
              {
                name: 'Sound 1',
                path: '/sounds/sound1.mp3',
              },
            ],
          },
        ],
      }

      useSoundboardStore.getState().setConfig(config)

      const state = useSoundboardStore.getState()
      expect(state.config).toEqual(config)
      expect(state.groups).toHaveLength(1)
      expect(state.groups[0].group_name).toBe('Test Group')
    })

  })

  describe('fetchData', () => {
    it('should use default endpoint when no config is set', async () => {
      const mockData = {
        groups: [],
      }

      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: true,
        json: async () => mockData,
      } as Response)

      global.fetch = mockFetch

      await useSoundboardStore.getState().fetchData()

      expect(mockFetch).toHaveBeenCalledWith('/mock/list.json')
    })

    it('should handle fetch errors', async () => {
      const mockFetch = vi.fn().mockRejectedValueOnce(new Error('Network error'))
      global.fetch = mockFetch

      await useSoundboardStore.getState().fetchData()

      const state = useSoundboardStore.getState()
      expect(state.isLoading).toBe(false)
      expect(state.error).toBeTruthy()
      expect(state.groups).toEqual([])
    })

    it('should handle HTTP errors', async () => {
      const mockFetch = vi.fn().mockResolvedValueOnce({
        ok: false,
        status: 404,
      } as Response)

      global.fetch = mockFetch

      await useSoundboardStore.getState().fetchData()

      const state = useSoundboardStore.getState()
      expect(state.isLoading).toBe(false)
      expect(state.error).toContain('404')
    })
  })

  describe('toggleSingleLoop', () => {
    it('should toggle single loop state', () => {
      const { toggleSingleLoop } = useSoundboardStore.getState()

      expect(useSoundboardStore.getState().isSingleLoopEnabled).toBe(false)

      toggleSingleLoop()
      expect(useSoundboardStore.getState().isSingleLoopEnabled).toBe(true)

      toggleSingleLoop()
      expect(useSoundboardStore.getState().isSingleLoopEnabled).toBe(false)
    })
  })

  describe('toggleOverlap', () => {
    it('should toggle overlap state', () => {
      const { toggleOverlap } = useSoundboardStore.getState()

      expect(useSoundboardStore.getState().isOverlapEnabled).toBe(true)

      toggleOverlap()
      expect(useSoundboardStore.getState().isOverlapEnabled).toBe(false)

      toggleOverlap()
      expect(useSoundboardStore.getState().isOverlapEnabled).toBe(true)
    })
  })

  describe('stopAllSounds', () => {
    it('should clear all active audio instances', () => {
      // Create mock audio instances
      const mockAudio1 = {
        pause: vi.fn(),
        currentTime: 0,
      } as unknown as HTMLAudioElement

      const mockAudio2 = {
        pause: vi.fn(),
        currentTime: 0,
      } as unknown as HTMLAudioElement

      useSoundboardStore.setState({
        activeAudioInstances: [mockAudio1, mockAudio2],
        currentTrack: { name: 'Test', path: '/test.mp3' },
      })

      useSoundboardStore.getState().stopAllSounds()

      expect(mockAudio1.pause).toHaveBeenCalled()
      expect(mockAudio2.pause).toHaveBeenCalled()
      expect(mockAudio1.currentTime).toBe(0)
      expect(mockAudio2.currentTime).toBe(0)

      const state = useSoundboardStore.getState()
      expect(state.activeAudioInstances).toEqual([])
      expect(state.currentTrack).toBeNull()
      expect(state.currentTime).toBe(0)
      expect(state.duration).toBe(0)
    })
  })

  describe('playRandom', () => {
    it('should play a random voice from available voices', () => {
      const mockConfig: SoundboardConfig = {
        groups: [
          {
            group_name: 'Group 1',
            group_description: 'Test',
            voice_list: [
              { name: 'Sound 1', path: '/sound1.mp3' },
              { name: 'Sound 2', path: '/sound2.mp3' },
            ],
          },
        ],
      }

      useSoundboardStore.getState().setConfig(mockConfig)

      const playSound = vi.spyOn(useSoundboardStore.getState(), 'playSound')
      useSoundboardStore.getState().playRandom()

      expect(playSound).toHaveBeenCalledWith(
        expect.objectContaining({
          name: expect.any(String),
          path: expect.stringMatching(/sound[12]\.mp3/),
        })
      )
    })

    it('should do nothing when no voices are available', () => {
      useSoundboardStore.getState().setConfig({ groups: [] })

      const playSound = vi.spyOn(useSoundboardStore.getState(), 'playSound')
      useSoundboardStore.getState().playRandom()

      expect(playSound).not.toHaveBeenCalled()
    })
  })

  describe('playSound', () => {
    it('should set current track when playing a sound', () => {
      const voice: Voice = {
        name: 'Test Sound',
        path: '/test.mp3',
      }

      useSoundboardStore.getState().playSound(voice)

      const state = useSoundboardStore.getState()
      expect(state.currentTrack).toEqual(voice)
    })

    it('should stop all sounds when overlap is disabled', () => {
      useSoundboardStore.setState({ isOverlapEnabled: false })

      const stopAllSounds = vi.spyOn(useSoundboardStore.getState(), 'stopAllSounds')

      const voice: Voice = {
        name: 'Test Sound',
        path: '/test.mp3',
      }

      useSoundboardStore.getState().playSound(voice)

      expect(stopAllSounds).toHaveBeenCalled()
    })

    it('should not stop all sounds when overlap is enabled', () => {
      useSoundboardStore.setState({ isOverlapEnabled: true })

      const stopAllSounds = vi.spyOn(useSoundboardStore.getState(), 'stopAllSounds')

      const voice: Voice = {
        name: 'Test Sound',
        path: '/test.mp3',
      }

      useSoundboardStore.getState().playSound(voice)

      expect(stopAllSounds).not.toHaveBeenCalled()
    })
  })
})
