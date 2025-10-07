import { describe, it, expect } from 'vitest'
import {
  voiceSchema,
  groupSchema,
  soundboardSchema,
  themeSchema,
  configSchema,
  messageEventSchema,
} from './schema'

describe('voiceSchema', () => {
  it('should validate a valid voice object', () => {
    const validVoice = {
      name: 'Test Sound',
      path: '/sounds/test.mp3',
    }

    const result = voiceSchema.safeParse(validVoice)
    expect(result.success).toBe(true)
  })

  it('should validate a voice with optional fields', () => {
    const validVoice = {
      name: 'Test Sound',
      path: '/sounds/test.mp3',
      iconPath: '/icons/test.png',
      description: 'Test description',
    }

    const result = voiceSchema.safeParse(validVoice)
    expect(result.success).toBe(true)
  })

  it('should reject voice without name', () => {
    const invalidVoice = {
      path: '/sounds/test.mp3',
    }

    const result = voiceSchema.safeParse(invalidVoice)
    expect(result.success).toBe(false)
  })

  it('should reject voice without path', () => {
    const invalidVoice = {
      name: 'Test Sound',
    }

    const result = voiceSchema.safeParse(invalidVoice)
    expect(result.success).toBe(false)
  })

  it('should reject voice with empty path', () => {
    const invalidVoice = {
      name: 'Test Sound',
      path: '',
    }

    const result = voiceSchema.safeParse(invalidVoice)
    expect(result.success).toBe(false)
  })
})

describe('groupSchema', () => {
  it('should validate a valid group object', () => {
    const validGroup = {
      group_name: 'Test Group',
      group_description: 'Test description',
      voice_list: [
        {
          name: 'Sound 1',
          path: '/sounds/sound1.mp3',
        },
      ],
    }

    const result = groupSchema.safeParse(validGroup)
    expect(result.success).toBe(true)
  })

  it('should validate a group with empty voice_list', () => {
    const validGroup = {
      group_name: 'Test Group',
      group_description: 'Test description',
      voice_list: [],
    }

    const result = groupSchema.safeParse(validGroup)
    expect(result.success).toBe(true)
  })

  it('should reject group without required fields', () => {
    const invalidGroup = {
      group_name: 'Test Group',
    }

    const result = groupSchema.safeParse(invalidGroup)
    expect(result.success).toBe(false)
  })
})

describe('soundboardSchema', () => {
  it('should validate a valid soundboard object', () => {
    const validSoundboard = {
      groups: [
        {
          group_name: 'Group 1',
          group_description: 'Description 1',
          voice_list: [
            {
              name: 'Sound 1',
              path: '/sounds/sound1.mp3',
            },
          ],
        },
      ],
    }

    const result = soundboardSchema.safeParse(validSoundboard)
    expect(result.success).toBe(true)
  })

  it('should validate soundboard with empty groups', () => {
    const validSoundboard = {
      groups: [],
    }

    const result = soundboardSchema.safeParse(validSoundboard)
    expect(result.success).toBe(true)
  })

  it('should reject soundboard without groups', () => {
    const invalidSoundboard = {}

    const result = soundboardSchema.safeParse(invalidSoundboard)
    expect(result.success).toBe(false)
  })
})

describe('themeSchema', () => {
  it('should validate an empty theme object', () => {
    const result = themeSchema.safeParse({})
    expect(result.success).toBe(true)
  })

  it('should validate a theme with colors', () => {
    const validTheme = {
      primary: '220 90% 56%',
      background: '0 0% 100%',
      foreground: '222.2 84% 4.9%',
    }

    const result = themeSchema.safeParse(validTheme)
    expect(result.success).toBe(true)
  })

  it('should validate undefined theme', () => {
    const result = themeSchema.safeParse(undefined)
    expect(result.success).toBe(true)
  })

  it('should reject theme with non-string values', () => {
    const invalidTheme = {
      primary: 123,
    }

    const result = themeSchema.safeParse(invalidTheme)
    expect(result.success).toBe(false)
  })
})

describe('configSchema', () => {
  it('should validate an empty config', () => {
    const result = configSchema.safeParse({})
    expect(result.success).toBe(true)
  })

  it('should validate config with title', () => {
    const validConfig = {
      title: 'My Soundboard',
    }

    const result = configSchema.safeParse(validConfig)
    expect(result.success).toBe(true)
  })

  it('should validate config with groups data', () => {
    const validConfig = {
      groups: [
        {
          group_name: 'Test Group',
          group_description: 'Test',
          voice_list: [
            {
              name: 'Sound 1',
              path: '/sounds/sound1.mp3',
            },
          ],
        },
      ],
    }

    const result = configSchema.safeParse(validConfig)
    expect(result.success).toBe(true)
  })

  it('should validate config with theme', () => {
    const validConfig = {
      theme: {
        primary: '220 90% 56%',
        background: '0 0% 100%',
      },
    }

    const result = configSchema.safeParse(validConfig)
    expect(result.success).toBe(true)
  })

  it('should validate undefined config', () => {
    const result = configSchema.safeParse(undefined)
    expect(result.success).toBe(true)
  })
})

describe('messageEventSchema', () => {
  it('should validate UPDATE_CONFIG message', () => {
    const validMessage = {
      type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
      config: {
        title: 'Test',
      },
    }

    const result = messageEventSchema.safeParse(validMessage)
    expect(result.success).toBe(true)
  })

  it('should validate UPDATE_CONFIG message with undefined config', () => {
    const validMessage = {
      type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
      config: undefined,
    }

    const result = messageEventSchema.safeParse(validMessage)
    expect(result.success).toBe(true)
  })

  it('should reject message with wrong type', () => {
    const invalidMessage = {
      type: 'INVALID_TYPE',
      config: {},
    }

    const result = messageEventSchema.safeParse(invalidMessage)
    expect(result.success).toBe(false)
  })

  it('should allow message with empty config object', () => {
    const validMessage = {
      type: 'SID_SOUNDBOARD_UPDATE_CONFIG',
      config: {},
    }

    const result = messageEventSchema.safeParse(validMessage)
    expect(result.success).toBe(true)
  })
})
