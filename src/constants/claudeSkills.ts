import type { ClaudeSkill } from '../types/claudeSkill'

// Source of truth for the skills themselves: https://github.com/TomerChermesh/claude-skills
// To show a new skill here, add one entry below (id = the skill's folder name in that repo).
export const CLAUDE_SKILLS_REPO: string = 'https://github.com/TomerChermesh/claude-skills'
export const CLAUDE_SKILLS_MARKETPLACE: string = 'TomerChermesh/claude-skills'
export const CLAUDE_SKILLS_MARKETPLACE_NAME: string = 'tomer-skills'

export const claudeSkillZipUrl = (id: string): string =>
    `${CLAUDE_SKILLS_REPO}/releases/latest/download/${id}.zip`

export const claudeSkillPageUrl = (id: string): string =>
    `${CLAUDE_SKILLS_REPO}/tree/main/plugins/${id}`

export const CLAUDE_SKILLS: ClaudeSkill[] = [
    {
        id: 'mail-polish',
        emoji: '📬',
        title: 'Mail Polish',
        description: 'Turns a messy mailbox into a clean one: rescues real mail from spam, files the inbox into a tidy folder tree, offers unsubscribes from marketing, audits folders and the archive, and generates importable filters.',
        highlights: ['Spam rescue', 'Inbox triage', 'Unsubscribe', 'Folder tree', 'Gmail filters'],
        note: 'Never deletes or unsubscribes without asking. Trash only, recoverable for 30 days.',
    },
]
