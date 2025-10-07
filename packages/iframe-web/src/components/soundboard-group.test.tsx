import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SoundboardGroup } from './soundboard-group'
import type { Group } from '@/lib/schema'
import { useSoundboardStore } from '@/lib/store'

// Mock the store
vi.mock('@/lib/store', () => ({
  useSoundboardStore: vi.fn(),
}))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MockStoreReturn = any

describe('SoundboardGroup', () => {
  const mockGroup: Group = {
    group_name: 'Test Group',
    group_description: 'This is a test group',
    voice_list: [
      {
        name: 'Sound 1',
        path: '/sound1.mp3',
      },
      {
        name: 'Sound 2',
        path: '/sound2.mp3',
      },
    ],
  }

  beforeEach(() => {
    vi.mocked(useSoundboardStore).mockReturnValue(vi.fn() as MockStoreReturn)
  })

  it('should render group name', () => {
    render(<SoundboardGroup group={mockGroup} />)

    expect(screen.getByText('Test Group')).toBeInTheDocument()
  })

  it('should render group description', () => {
    render(<SoundboardGroup group={mockGroup} />)

    expect(screen.getByText('This is a test group')).toBeInTheDocument()
  })

  it('should render all voice buttons', () => {
    render(<SoundboardGroup group={mockGroup} />)

    expect(screen.getByText('Sound 1')).toBeInTheDocument()
    expect(screen.getByText('Sound 2')).toBeInTheDocument()
  })

  it('should render correct number of buttons', () => {
    render(<SoundboardGroup group={mockGroup} />)

    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
  })

  it('should render empty group', () => {
    const emptyGroup: Group = {
      group_name: 'Empty Group',
      group_description: 'No sounds here',
      voice_list: [],
    }

    render(<SoundboardGroup group={emptyGroup} />)

    expect(screen.getByText('Empty Group')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
