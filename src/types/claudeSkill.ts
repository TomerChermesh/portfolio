export type ClaudeSkill = {
    id: string
    emoji: string
    /** Accent colour behind the emoji, so dark emoji stay visible on the dark card. Same as the skill's card in the claude-skills repo. */
    accent: string
    title: string
    description: string
    highlights: string[]
    note?: string
}
