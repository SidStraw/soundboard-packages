

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useSoundboardStore } from "@/lib/store"
import { Repeat1, Shuffle, Square, Layers } from "lucide-react"

export function PlayerBar() {
  const { isSingleLoopEnabled, isOverlapEnabled, toggleSingleLoop, toggleOverlap, playRandom, stopAllSounds } =
    useSoundboardStore()

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50">
      <div className="max-w-2xl mx-auto bg-background/80 backdrop-blur-md border border-border/50 rounded-2xl shadow-2xl p-4">
        <div className="flex items-center justify-center gap-6">
          {/* Single Loop Toggle */}
          <Button
            variant={isSingleLoopEnabled ? "default" : "outline"}
            size="lg"
            onClick={toggleSingleLoop}
            aria-label="單曲循環"
            title="單曲循環"
            className="h-12 w-12 rounded-full"
          >
            <Repeat1 className="h-5 w-5" />
          </Button>

          {/* Random Play */}
          <Button
            variant="outline"
            size="lg"
            onClick={playRandom}
            aria-label="隨機播放"
            title="隨機播放"
            className="h-12 w-12 rounded-full"
          >
            <Shuffle className="h-5 w-5" />
          </Button>

          {/* Stop All */}
          <Button
            variant="outline"
            size="lg"
            onClick={stopAllSounds}
            aria-label="停止全部"
            title="停止全部"
            className="h-12 w-12 rounded-full"
          >
            <Square className="h-5 w-5" />
          </Button>

          {/* Overlap Mode Switch */}
          <div className="flex items-center gap-3 bg-muted/50 rounded-full px-4 py-2">
            <Layers className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">重疊</span>
            <Switch checked={isOverlapEnabled} onCheckedChange={toggleOverlap} aria-label="重疊播放模式" />
          </div>
        </div>
      </div>
    </div>
  )
}
