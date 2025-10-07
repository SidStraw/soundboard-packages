import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { VoiceButton } from './voice-button'
import { useSoundboardStore } from '@/lib/store'
import type { Voice } from '@/lib/schema'

// Mock the store
vi.mock('@/lib/store', () => ({
  useSoundboardStore: vi.fn(),
}))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MockStoreReturn = any

describe('VoiceButton', () => {
  const mockVoice: Voice = {
    name: 'Test Sound',
    path: '/test.mp3',
    description: 'Test Description',
  }

  it('should render voice name', () => {
    vi.mocked(useSoundboardStore).mockReturnValue(vi.fn() as MockStoreReturn)

    render(<VoiceButton voice={mockVoice} />)

    expect(screen.getByText('Test Sound')).toBeInTheDocument()
  })

  it('should have correct aria-label', () => {
    vi.mocked(useSoundboardStore).mockReturnValue(vi.fn() as MockStoreReturn)

    render(<VoiceButton voice={mockVoice} />)

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-label', '播放 Test Sound')
  })

  it('should have correct title attribute', () => {
    vi.mocked(useSoundboardStore).mockReturnValue(vi.fn() as MockStoreReturn)

    render(<VoiceButton voice={mockVoice} />)

    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('title', 'Test Description')
  })

  it('should call playSound when clicked', () => {
    const mockPlaySound = vi.fn()

    vi.mocked(useSoundboardStore).mockImplementation((selector: MockStoreReturn) => {
      return selector({ playSound: mockPlaySound })
    })

    render(<VoiceButton voice={mockVoice} />)

    const button = screen.getByRole('button')
    fireEvent.click(button)

    expect(mockPlaySound).toHaveBeenCalledWith(mockVoice)
  })

  it('should render without description', () => {
    const voiceWithoutDesc: Voice = {
      name: 'Test Sound',
      path: '/test.mp3',
    }

    vi.mocked(useSoundboardStore).mockReturnValue(vi.fn() as MockStoreReturn)

    render(<VoiceButton voice={voiceWithoutDesc} />)

    expect(screen.getByText('Test Sound')).toBeInTheDocument()
  })
})
