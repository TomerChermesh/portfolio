import { FONT_MONO } from '../constants/style'
import React, { useState } from 'react'
import { PhonePager, SECTION_ANCHOR, SectionNav, useSectionSpy, type PagerItem } from '../components/SectionPager'
import { PHONE_QUERY } from './ProjectsView'
import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Link,
    Typography,
    useMediaQuery,
} from '@mui/material'
import DownloadIcon from '@mui/icons-material/Download'
import ExtensionIcon from '@mui/icons-material/Extension'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckIcon from '@mui/icons-material/Check'
import GitHubIcon from '@mui/icons-material/GitHub'
import type { ClaudeSkill } from '../types/claudeSkill'
import {
    CLAUDE_SKILLS,
    CLAUDE_SKILLS_MARKETPLACE,
    CLAUDE_SKILLS_MARKETPLACE_NAME,
    CLAUDE_SKILLS_REPO,
    claudeSkillPageUrl,
    claudeSkillZipUrl,
} from '../constants/claudeSkills'

const BORDER: string = '1px solid rgba(148,163,184,0.5)'
const MUTED: string = '#9ca3af'
const TEXT: string = '#e5e7eb'

const CopyLine: React.FC<{text: string}> = ({ text }) => {
    const [copied, setCopied] = useState<boolean>(false)

    const copy = (): void => {
        navigator.clipboard?.writeText(text).then(() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1500)
        })
    }

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                border: '1px solid rgba(148,163,184,0.35)',
                bgcolor: 'rgba(15,23,42,0.75)',
                borderRadius: 2,
                pl: 1.5,
                pr: 0.5,
                py: 0.5,
                my: 1,
            }}
        >
            <Typography component='code' sx={{ flex: 1, fontFamily: FONT_MONO, fontSize: 13, color: TEXT, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                {text}
            </Typography>
            <IconButton size='small' onClick={copy} aria-label='Copy' sx={{ color: copied ? '#4ade80' : MUTED }}>
                {copied ? <CheckIcon fontSize='small'/> : <ContentCopyIcon fontSize='small'/>}
            </IconButton>
        </Box>
    )
}

const InstallDialog: React.FC<{skill: ClaudeSkill | null, onClose: () => void}> = ({ skill, onClose }) => (
    <Dialog
        open={skill !== null}
        onClose={onClose}
        maxWidth='sm'
        fullWidth
        slotProps={{
            paper: { sx: { bgcolor: '#020617', border: BORDER, borderRadius: 3, backgroundImage: 'none' } }
        }}
    >
        <DialogTitle sx={{ color: TEXT, pb: 0.5 }}>Install {skill?.title}</DialogTitle>
        <DialogContent>
            <Typography sx={{ color: TEXT, fontSize: 14, fontWeight: 600, mt: 1 }}>Claude app</Typography>
            <Typography sx={{ color: MUTED, fontSize: 13 }}>
                Open <b>Plugins → Add marketplace</b>, paste this address, then install <b>{skill?.id}</b> from the list:
            </Typography>
            <CopyLine text={CLAUDE_SKILLS_MARKETPLACE}/>

            <Typography sx={{ color: TEXT, fontSize: 14, fontWeight: 600, mt: 2 }}>Claude Code</Typography>
            <CopyLine text={`/plugin marketplace add ${CLAUDE_SKILLS_MARKETPLACE}`}/>
            <CopyLine text={`/plugin install ${skill?.id}@${CLAUDE_SKILLS_MARKETPLACE_NAME}`}/>

            <Typography sx={{ color: MUTED, fontSize: 13, mt: 2 }}>
                Prefer a file? <Link href={skill ? claudeSkillZipUrl(skill.id) : '#'} sx={{ color: '#60a5fa' }}>Download the ZIP</Link> and upload it in Claude where you add skills.
            </Typography>
        </DialogContent>
    </Dialog>
)

// The skill's emoji on a glow in its own colour (same as its card in the claude-skills repo), so dark emoji stay visible.
// Used on the card, in the desktop menu and in the phone's row of icons, so the skill looks the same everywhere
const EmojiTile: React.FC<{emoji: string, accent: string, size: number}> = ({ emoji, accent, size }) => (
    <Box
        aria-hidden
        sx={{
            width: size,
            height: size,
            flexShrink: 0,
            borderRadius: `${Math.round(size / 4)}px`,
            border: `1px solid ${accent}aa`,
            background: `radial-gradient(circle at 50% 45%, ${accent}66 0%, ${accent}22 55%, #020617 100%)`,
            boxShadow: `0 0 ${Math.round(size / 3)}px ${accent}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: Math.round(size * 0.55),
            lineHeight: 1,
        }}
    >
        {emoji}
    </Box>
)

const SkillCard: React.FC<{skill: ClaudeSkill, onInstall: () => void, fill?: boolean}> = ({ skill, onInstall, fill }) => (
    <Card
        sx={{
            bgcolor: '#020617',
            borderRadius: 3,
            border: BORDER,
            boxShadow: '0 18px 50px rgba(15,23,42,0.9)',
            width: '100%',
            
            display: 'flex',
            flexDirection: 'column',
            // Phones: as tall as its content, pinned to the top, and scrolls inside only if it is ever taller than the screen
            ...(fill && {alignSelf: 'flex-start', maxHeight: '100%', minHeight: 0, overflowY: 'auto'}),
        }}
    >
        <CardContent sx={{ p: {xs: 2, sm: 2.5}, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <EmojiTile emoji={skill.emoji} accent={skill.accent} size={44}/>
                <Box sx={{ flex: 1 }}>
                    <Typography sx={{ color: TEXT, fontWeight: 600, fontSize: 17 }}>{skill.title}</Typography>
                    <Typography sx={{ color: MUTED, fontSize: 12, fontFamily: FONT_MONO }}>{skill.id}</Typography>
                </Box>
                <IconButton
                    component='a'
                    href={claudeSkillPageUrl(skill.id)}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label={`${skill.title} on GitHub`}
                    sx={{ color: MUTED }}
                >
                    <GitHubIcon fontSize='small'/>
                </IconButton>
            </Box>

            <Typography sx={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.55 }}>{skill.description}</Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {skill.highlights.map(h => (
                    <Chip key={h} label={h} size='small' variant='outlined' sx={{ color: '#cbd5e1', borderColor: 'rgba(148,163,184,0.4)' }}/>
                ))}
            </Box>

            {skill.note && <Typography sx={{ color: MUTED, fontSize: 12 }}>{skill.note}</Typography>}

            <Box sx={{ display: 'flex', gap: 1, mt: 'auto', pt: 1, flexWrap: 'wrap' }}>
                <Button
                    variant='contained'
                    startIcon={<ExtensionIcon/>}
                    onClick={onInstall}
                    sx={{ flex: '1 1 auto' }}
                >
                    Install via marketplace
                </Button>
                <Button
                    variant='outlined'
                    startIcon={<DownloadIcon/>}
                    href={claudeSkillZipUrl(skill.id)}
                    sx={{ flex: '1 1 auto' }}
                >
                    Download ZIP
                </Button>
            </Box>
        </CardContent>
    </Card>
)

const sectionId = (id: string): string => `skill-${id}`

const SKILL_ITEMS: PagerItem[] = CLAUDE_SKILLS.map(skill => ({id: skill.id, name: skill.title, icon: (size: number) => <EmojiTile emoji={skill.emoji} accent={skill.accent} size={size}/>}))

// Same as Projects: a menu at the top on wide screens, one skill at a time on phones
const DesktopSkills: React.FC<{onInstall: (skill: ClaudeSkill) => void}> = ({ onInstall }) => {
    const [active, pick] = useSectionSpy(SKILL_ITEMS, sectionId)
    return (
        <Box sx={{ width: '100%', pt: 2, pb: 4 }}>
            <Box sx={{ mb: 3, maxWidth: 620 }}>
                <Typography component='h1' variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Claude Skills</Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, mt: 1 }}>
                    Skills I built for Claude. Add the marketplace once to get every skill and its updates, or download a single skill as a ZIP.
                </Typography>
                <Link
                    href={CLAUDE_SKILLS_REPO}
                    target='_blank'
                    rel='noopener noreferrer'
                    sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 1.5, color: '#60a5fa', fontSize: 13 }}
                >
                    <GitHubIcon sx={{ fontSize: 16 }}/> {CLAUDE_SKILLS_MARKETPLACE}
                </Link>
            </Box>
            <SectionNav items={SKILL_ITEMS} active={active} onPick={pick} label='Claude Skills'/>
            <Box sx={{ display: 'grid', gridTemplateColumns: {sm: '1fr', md: '1fr 1fr'}, gap: 2.5, alignItems: 'stretch' }}>
                {CLAUDE_SKILLS.map(skill => (
                    <Box key={skill.id} id={sectionId(skill.id)} sx={{ ...SECTION_ANCHOR, display: 'flex' }}>
                        <SkillCard skill={skill} onInstall={() => onInstall(skill)}/>
                    </Box>
                ))}
            </Box>
        </Box>
    )
}

export const ClaudeSkillsView: React.FC = () => {
    const [installing, setInstalling] = useState<ClaudeSkill | null>(null)
    const isPhone = useMediaQuery(PHONE_QUERY, {noSsr: true})

    return (
        <>
            {isPhone
                ? <PhonePager title='Claude Skills' items={SKILL_ITEMS} render={i => <SkillCard skill={CLAUDE_SKILLS[i]} onInstall={() => setInstalling(CLAUDE_SKILLS[i])} fill/>}/>
                : <DesktopSkills onInstall={setInstalling}/>}
            <InstallDialog skill={installing} onClose={() => setInstalling(null)}/>
        </>
    )
}
