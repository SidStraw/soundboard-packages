import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'
import { useSoundboardStore } from '@/lib/store'

// Mock the store
vi.mock('@/lib/store', () => ({
  useSoundboardStore: vi.fn(),
}))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type MockStoreReturn = any

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should show loading state', () => {
    vi.mocked(useSoundboardStore).mockReturnValue({
      groups: [],
      isLoading: true,
      error: null,
      fetchData: vi.fn(),
    } as MockStoreReturn)

    render(<App />)

    expect(screen.getByText('載入音效板資料中...')).toBeInTheDocument()
  })

  it('should show error state', () => {
    const mockFetchData = vi.fn()

    vi.mocked(useSoundboardStore).mockReturnValue({
      groups: [],
      isLoading: false,
      error: 'Failed to load',
      fetchData: mockFetchData,
    } as MockStoreReturn)

    render(<App />)

    expect(screen.getByText('Failed to load')).toBeInTheDocument()
  })

  it('should show empty state when no groups', () => {
    vi.mocked(useSoundboardStore).mockReturnValue({
      groups: [],
      isLoading: false,
      error: null,
      fetchData: vi.fn(),
    } as MockStoreReturn)

    render(<App />)

    expect(screen.getByText('沒有可用的語音資料')).toBeInTheDocument()
  })

  it('should render groups when data is loaded', () => {
    const mockGroups = [
      {
        group_name: 'Test Group',
        group_description: 'Test Description',
        voice_list: [
          {
            name: 'Sound 1',
            path: '/sound1.mp3',
          },
        ],
      },
    ]

    vi.mocked(useSoundboardStore).mockReturnValue({
      groups: mockGroups,
      isLoading: false,
      error: null,
      fetchData: vi.fn(),
    } as MockStoreReturn)

    render(<App />)

    expect(screen.getByText('互動式語音按鈕')).toBeInTheDocument()
    expect(screen.getByText('Test Group')).toBeInTheDocument()
  })

  it('should call fetchData on mount', () => {
    const mockFetchData = vi.fn()

    vi.mocked(useSoundboardStore).mockReturnValue({
      groups: [],
      isLoading: false,
      error: null,
      fetchData: mockFetchData,
    } as MockStoreReturn)

    render(<App />)

    expect(mockFetchData).toHaveBeenCalledTimes(1)
  })
})
