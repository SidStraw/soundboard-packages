import { useEffect } from "react"
import { useSoundboardStore } from "@/lib/store"
import { SoundboardGroup } from "@/components/soundboard-group"
import { PlayerBar } from "@/components/player-bar"
import { Loader2 } from "lucide-react"
import { AudioErrorFallback } from "@/components/audio-error-fallback"

function App() {
  const { config, groups, isLoading, error, fetchData } = useSoundboardStore()

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">載入音效板資料中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <AudioErrorFallback
          error={error}
          onRetry={() => {
            // Clear error and retry
            useSoundboardStore.setState({ error: null })
            fetchData()
          }}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-40">
        {config?.banner && (
          <div className="w-full">
            <img
              src={config.banner}
              alt="Banner"
              className="w-full h-auto max-h-64 object-cover"
            />
          </div>
        )}
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">
            {config?.title || "互動式語音按鈕"}
          </h1>
          <p className="text-muted-foreground mt-2">
            {config?.description || "點擊按鈕播放語音，使用底部播放器控制播放行為"}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {groups.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">沒有可用的語音資料</p>
          </div>
        ) : (
          <div className="space-y-8">
            {groups.map((group, index) => (
              <SoundboardGroup key={index} group={group} />
            ))}
          </div>
        )}
      </main>

      {/* Bottom spacing for fixed player bar */}
      <div className="h-24" />

      {/* Fixed Player Bar */}
      <PlayerBar />
    </div>
  )
}

export default App
