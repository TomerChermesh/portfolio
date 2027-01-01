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
        accent: '#60a5fa',
        title: 'Mail Polish',
        description: 'Turns a messy mailbox into a clean one: rescues real mail from spam, files the inbox into a tidy folder tree, offers unsubscribes from marketing, audits folders and the archive, and generates importable filters.',
        highlights: ['Spam rescue', 'Inbox triage', 'Unsubscribe', 'Folder tree', 'Gmail filters'],
        note: 'Never deletes or unsubscribes without asking. Trash only, recoverable for 30 days.',
    },
    {
        id: 'crawl-me-maybe',
        emoji: '🕷️',
        accent: '#a78bfa',
        title: 'Crawl Me Maybe',
        description: 'Gets your site found by Google and makes its links look great on WhatsApp, LinkedIn, Slack and X: meta tags, a share image, structured data, sitemaps and per-page tags for single-page apps.',
        highlights: ['Meta tags', 'Link previews', 'Share image', 'JSON-LD', 'Sitemap'],
        note: 'Shows every title, description and share image before adding it.',
    },
    {
        id: 'appsolutely',
        emoji: '📱',
        accent: '#38bdf8',
        title: 'Appsolutely',
        description: 'Turns a website that fits a phone into one that feels like an app on it: installable on iPhone and Android, a bottom tab bar, less scrolling, proper touch targets, and light and dark themes.',
        highlights: ['Install', 'Tab bar', 'Less scrolling', 'Safe areas', 'Dark mode'],
        note: 'Proposes options before changing navigation or redesigning a screen.',
    },
    {
        id: 'ship-happens',
        emoji: '🚀',
        accent: '#f97316',
        title: 'Ship Happens',
        description: 'The pre-launch checklist: privacy policy, account deletion, security headers, real 404 and error pages, feedback, sign-in verification, monitoring and backups, checked against what your app actually does.',
        highlights: ['Privacy', 'Account deletion', 'Headers', '404 & errors', 'Monitoring'],
        note: 'Legal text is a draft for you to review, never legal advice.',
    },
    {
        id: 'mirror-mirror',
        emoji: '🌐',
        accent: '#34d399',
        title: 'Mirror Mirror',
        description: 'Makes your app feel native in Hebrew or another right-to-left language and in English: direction, logical CSS, icons that flip, mixed text, formatting, fonts and a language switcher.',
        highlights: ['Direction', 'Logical CSS', 'Icons', 'Mixed text', 'Switcher'],
        note: 'Proposes wording changes before touching your copy.',
    },
    {
        id: 'lockdown',
        emoji: '🔒',
        accent: '#facc15',
        title: 'Lockdown',
        description: 'Finds security holes and license traps, sorts them into four groups by effort and urgency, then fixes the groups you pick and re-scans in a loop until nothing is left.',
        highlights: ['Library CVEs', 'Secrets', 'Injection & XSS', 'Auth', 'Licenses'],
        note: 'Never prints secrets in full. Breaking changes wait for your yes.',
    },
]
