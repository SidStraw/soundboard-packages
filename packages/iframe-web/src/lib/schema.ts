import { z } from "zod"

// Single voice/audio item
export const voiceSchema = z.object({
  name: z.string(),
  path: z.string().min(1), // Changed from .url() to allow demo paths
  iconPath: z.string().optional(),
  description: z.string().optional(),
})

// Voice group/category
export const groupSchema = z.object({
  group_name: z.string(),
  group_description: z.string(),
  voice_list: z.array(voiceSchema),
})

// Main API response structure
export const soundboardSchema = z.object({
  groups: z.array(groupSchema),
})

// Theme configuration
export const themeSchema = z.object({
  // Primary colors
  primary: z.string().optional(),
  primaryForeground: z.string().optional(),

  // Background colors
  background: z.string().optional(),
  foreground: z.string().optional(),

  // Muted colors
  muted: z.string().optional(),
  mutedForeground: z.string().optional(),

  // Card colors
  card: z.string().optional(),
  cardForeground: z.string().optional(),

  // Popover colors
  popover: z.string().optional(),
  popoverForeground: z.string().optional(),

  // Border and input
  border: z.string().optional(),
  input: z.string().optional(),

  // Accent colors
  accent: z.string().optional(),
  accentForeground: z.string().optional(),

  // Destructive colors
  destructive: z.string().optional(),
  destructiveForeground: z.string().optional(),

  // Ring
  ring: z.string().optional(),

  // Radius
  radius: z.string().optional(),
}).optional()

// Soundboard configuration
export const configSchema = z.object({
  // Page metadata
  title: z.string().optional(),
  description: z.string().optional(),
  banner: z.string().optional(),

  // Theme colors
  theme: themeSchema,

  // Groups data
  groups: z.array(groupSchema).optional(),
}).optional()

// PostMessage event schema
export const messageEventSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("SID_SOUNDBOARD_UPDATE_CONFIG"),
    config: configSchema,
  }),
])

// TypeScript types
export type Voice = z.infer<typeof voiceSchema>
export type Group = z.infer<typeof groupSchema>
export type SoundboardData = z.infer<typeof soundboardSchema>
export type Theme = z.infer<typeof themeSchema>
export type SoundboardConfig = z.infer<typeof configSchema>
export type MessageEvent = z.infer<typeof messageEventSchema>
