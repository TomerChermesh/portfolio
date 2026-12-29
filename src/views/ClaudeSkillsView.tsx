import { FONT_MONO } from '../constants/style'
import React, { useState } from 'react'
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

const SkillCard: React.FC<{skill: ClaudeSkill, onInstall: () => void}> = ({ skill, onInstall }) => (
    <Card
        sx={{
            bgcolor: '#020617',
            borderRadius: 3,
            border: BORDER,
            boxShadow: '0 18px 50px rgba(15,23,42,0.9)',
            width: '100%',
            maxWidth: 440,
            display: 'flex',
            flexDirection: 'column',
        }}
    >
        <CardContent sx={{ p: {xs: 2, sm: 2.5}, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        border: '1px solid rgba(148,163,184,0.35)',
                        bgcolor: 'rgba(15,23,42,0.55)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 24,
                    }}
                    aria-hidden
                >
                    {skill.emoji}
                </Box>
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
                    sx={{ flex: '1 1 auto', whiteSpace: 'nowrap', textTransform: 'none', borderRadius: 2, color: '#fff', bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
                >
                    Install via marketplace
                </Button>
                <Button
                    variant='outlined'
                    startIcon={<DownloadIcon/>}
                    href={claudeSkillZipUrl(skill.id)}
                    sx={{ flex: '1 1 auto', whiteSpace: 'nowrap', textTransform: 'none', borderRadius: 2, color: TEXT, borderColor: 'rgba(148,163,184,0.6)' }}
                >
                    Download ZIP
                </Button>
            </Box>
        </CardContent>
    </Card>
)

export const ClaudeSkillsView: React.FC = () => {
    const [installing, setInstalling] = useState<ClaudeSkill | null>(null)

    return (
        <Box sx={{ width: '100%', pt: {xs: 1, sm: 2}, pb: {xs: 4, sm: 4} }}>
            <Box sx={{ textAlign: 'center', mb: {xs: 3, sm: 4}, px: 2 }}>
                <Typography variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Claude Skills</Typography>
                <Typography sx={{ color: MUTED, fontSize: 14, mt: 1, maxWidth: 560, mx: 'auto' }}>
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

            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {xs: '1fr', md: CLAUDE_SKILLS.length > 1 ? '1fr 1fr' : '1fr'},
                    gap: 2.5,
                    justifyItems: 'center',
                    maxWidth: 800,
                    mx: 'auto',
                    px: {xs: 1, sm: 0},
                }}
            >
                {CLAUDE_SKILLS.map(skill => (
                    <SkillCard key={skill.id} skill={skill} onInstall={() => setInstalling(skill)}/>
                ))}
            </Box>

            <InstallDialog skill={installing} onClose={() => setInstalling(null)}/>
        </Box>
    )
}
