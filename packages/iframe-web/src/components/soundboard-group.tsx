import type { Group } from "@/lib/schema"
import { VoiceButton } from "./voice-button"

interface SoundboardGroupProps {
  group: Group
}

export function SoundboardGroup({ group }: SoundboardGroupProps) {
  return (
    <div className="mb-8">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-foreground mb-2">{group.group_name}</h2>
        <p className="text-muted-foreground">{group.group_description}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {group.voice_list.map((voice, index) => (
          <VoiceButton key={`${group.group_name}-${index}`} voice={voice} />
        ))}
      </div>
    </div>
  )
}
