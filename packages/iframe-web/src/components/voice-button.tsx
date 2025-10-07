

import { Button } from "@/components/ui/button"
import type { Voice } from "@/lib/schema"
import { useSoundboardStore } from "@/lib/store"
import { Volume2 } from "lucide-react"

interface VoiceButtonProps {
  voice: Voice
}

export function VoiceButton({ voice }: VoiceButtonProps) {
  const playSound = useSoundboardStore((state) => state.playSound)

  return (
    <Button
      variant="outline"
      className="h-16 w-full flex flex-col items-center justify-center gap-1 hover:bg-primary/10 transition-colors"
      onClick={() => playSound(voice)}
      title={voice.description}
      aria-label={`播放 ${voice.name}`}
    >
      <Volume2 className="h-4 w-4" />
      <span className="text-sm font-medium truncate w-full text-center">{voice.name}</span>
    </Button>
  )
}
