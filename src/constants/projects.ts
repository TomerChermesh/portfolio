import ROOF_ICON from '../assets/images/projects/roof_icon.webp'
import ONION_ICON from '../assets/images/projects/onion_icon.webp'
import STADIUMAP_ICON from '../assets/images/projects/stadiumap_icon.webp'
import FPL_ICON from '../assets/images/projects/fpl_icon.webp'
import WEIRWOOD_ICON from '../assets/images/projects/weirwood_icon.webp'
import BALLOAN_ICON from '../assets/images/projects/balloan_icon.webp'
import CLAUDE_SKILLS_LOGO from '../assets/images/claude_skills_logo.svg'
import TIC_TAC_TOE_LOGO from '../assets/images/tictactoe_logo.svg'
import ROOF_SHOT from '../assets/images/projects/roof_shot.webp'
import ONION_SHOT from '../assets/images/projects/onion_shot.webp'
import STADIUMAP_SHOT from '../assets/images/projects/stadiumap_shot.webp'
import FPL_SHOT from '../assets/images/projects/fpl_shot.webp'
import WEIRWOOD_SHOT from '../assets/images/projects/weirwood_shot.webp'
import BALLOAN_SHOT from '../assets/images/projects/balloan_shot.webp'
import TICTACTOE_SHOT from '../assets/images/projects/tictactoe_shot.webp'
import {
    PROJECT_BALLOAN,
    PROJECT_CLAUDE_SKILLS,
    PROJECT_FPL_MLI,
    PROJECT_ONION,
    PROJECT_ROOF,
    PROJECT_STADIUMAP,
    PROJECT_TICTACTOE,
    PROJECT_WEIRWOOD,
} from './links'

export interface Project {
    id: string
    name: string
    /** The app's own icon, shown as an app tile */
    icon: string
    /** Icons that are a full app tile already (with their own background) vs. a bare logo that needs a tile */
    iconIsTile: boolean
    description: string
    tags: string[]
    /** Live site, if there is one */
    url?: string
    repo: string
    screenshot?: string
}

// Live apps first, newest first; code-only projects after them
export const PROJECTS: Project[] = [
    {
        id: 'roof',
        name: 'Roof',
        icon: ROOF_ICON,
        iconIsTile: true,
        description: 'Run a household together. Bills come in from Gmail on their own, next to fixed costs, income, tasks and a shared calendar, on one dashboard that shows what needs attention.',
        tags: ['React', 'Cloudflare Workers', 'D1', 'Gmail API'],
        url: PROJECT_ROOF,
        repo: 'https://github.com/TomerChermesh/roof',
        screenshot: ROOF_SHOT,
    },
    {
        id: 'onion',
        name: 'Onion',
        icon: ONION_ICON,
        iconIsTile: true,
        description: 'What to wear today. Reads up to four forecasts for each place on your plan and lays out the outfit, layer by layer, in Hebrew or English.',
        tags: ['React', 'TypeScript', 'Cloudflare Pages', 'D1'],
        url: PROJECT_ONION,
        repo: 'https://github.com/TomerChermesh/onion',
        screenshot: ONION_SHOT,
    },
    {
        id: 'stadiumap',
        name: 'Stadiumap',
        icon: STADIUMAP_ICON,
        iconIsTile: true,
        description: 'A football stadiums passport. Explore grounds on a world map, mark the ones you visited and collect a stamp for each.',
        tags: ['React', 'TypeScript', 'Gemini', 'Cloudflare', 'Neon'],
        url: PROJECT_STADIUMAP,
        repo: 'https://github.com/TomerChermesh/stadiumap',
        screenshot: STADIUMAP_SHOT,
    },
    {
        id: 'fpl',
        name: 'FPL Admin',
        icon: FPL_ICON,
        iconIsTile: true,
        description: 'Turns a Fantasy Premier League mini-league into a gameweek report: captains, chips, transfers and the league\'s template team.',
        tags: ['React', 'TypeScript', 'FastAPI', 'Python'],
        url: PROJECT_FPL_MLI,
        repo: 'https://github.com/TomerChermesh/fpl_admin',
        screenshot: FPL_SHOT,
    },
    {
        id: 'weirwood',
        name: 'Weirwood',
        icon: WEIRWOOD_ICON,
        iconIsTile: true,
        description: 'An illustrated guide to A Song of Ice and Fire: twelve thousand years of Westeros on one timeline, with its houses, people, dragons and swords.',
        tags: ['React 19', 'TypeScript', 'Tailwind', 'Supabase'],
        url: PROJECT_WEIRWOOD,
        repo: 'https://github.com/TomerChermesh/weirwood',
        screenshot: WEIRWOOD_SHOT,
    },
    {
        id: 'balloan',
        name: 'Balloan',
        icon: BALLOAN_ICON,
        iconIsTile: true,
        description: 'Compare personal loan offers, especially balloon loans, side by side: monthly payments, full schedules and early-repayment simulations.',
        tags: ['React', 'TypeScript', 'Firebase', 'Vercel'],
        url: PROJECT_BALLOAN,
        repo: 'https://github.com/TomerChermesh/balloan-app',
        screenshot: BALLOAN_SHOT,
    },
    {
        id: 'claude-skills',
        name: 'Claude Skills',
        icon: CLAUDE_SKILLS_LOGO,
        iconIsTile: false,
        description: 'Skills I built for Claude, packaged as a plugin marketplace. Add it once to get every skill and its updates.',
        tags: ['Claude', 'Agent skills'],
        url: '/#claude-skills',
        repo: PROJECT_CLAUDE_SKILLS,
    },
    {
        id: 'tictactoe',
        name: 'Tic Tac Toe',
        icon: TIC_TAC_TOE_LOGO,
        iconIsTile: false,
        description: 'Play a friend or an AI opponent powered by Google Gemini, with matchups, a running score and resumable games.',
        tags: ['React', 'FastAPI', 'MongoDB', 'Gemini'],
        repo: PROJECT_TICTACTOE,
        screenshot: TICTACTOE_SHOT,
    },
]
