import React from 'react'
import { Box, Button, Card, CardContent, Chip, IconButton, Typography } from '@mui/material'
import GitHubIcon from '@mui/icons-material/GitHub'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { FONT_MONO } from '../constants/style'
import { PROJECTS, Project } from '../constants/projects'

// Same card language as the Claude Skills page: dark card, thin border, real app icon in a tile
const BORDER: string = '1px solid rgba(148,163,184,0.5)'
const MUTED: string = '#9ca3af'
const TEXT: string = '#e5e7eb'

const host = (url: string): string => url.replace(/^https?:\/\//, '').replace(/\/$/, '').replace(/^\/#/, 'tomerchermesh.com/#')

const AppIcon: React.FC<{project: Project}> = ({ project }) => (
    <Box
        component='img'
        src={project.icon}
        alt=''
        sx={{
            width: 48,
            height: 48,
            borderRadius: '12px',
            flexShrink: 0,
            objectFit: project.iconIsTile ? 'cover' : 'contain',
            p: project.iconIsTile ? 0 : 1,
            bgcolor: project.iconIsTile ? 'transparent' : 'rgba(15,23,42,0.9)',
            border: project.iconIsTile ? 'none' : '1px solid rgba(148,163,184,0.35)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
        }}
    />
)

const ProjectCard: React.FC<{project: Project}> = ({ project }) => {
    const external = project.url?.startsWith('http')
    return (
        <Card
            sx={{
                bgcolor: '#020617',
                borderRadius: 3,
                border: BORDER,
                boxShadow: '0 18px 50px rgba(15,23,42,0.9)',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease-out, border-color 0.2s',
                '&:hover': { transform: 'translateY(-3px)', borderColor: 'rgba(148,163,184,0.8)' },
            }}
        >
            <CardContent sx={{ p: {xs: 2, sm: 2.5}, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <AppIcon project={project}/>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography sx={{ color: TEXT, fontWeight: 600, fontSize: 17 }}>{project.name}</Typography>
                        <Typography noWrap sx={{ color: MUTED, fontSize: 12, fontFamily: FONT_MONO }}>
                            {project.url ? host(project.url) : 'Code on GitHub'}
                        </Typography>
                    </Box>
                    <IconButton component='a' href={project.repo} target='_blank' rel='noopener noreferrer' aria-label={`${project.name} on GitHub`} sx={{ color: MUTED }}>
                        <GitHubIcon fontSize='small'/>
                    </IconButton>
                </Box>

                {project.screenshot && (
                    <Box
                        component='a'
                        href={project.url ?? project.repo}
                        target={external || !project.url ? '_blank' : undefined}
                        rel='noopener noreferrer'
                        aria-label={`Open ${project.name}`}
                        sx={{ display: 'block', borderRadius: 2, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.25)' }}
                    >
                        <Box
                            component='img'
                            src={project.screenshot}
                            alt={`${project.name} screenshot`}
                            loading='lazy'
                            sx={{ display: 'block', width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', transition: 'transform 0.4s ease-out', '&:hover': { transform: 'scale(1.03)' } }}
                        />
                    </Box>
                )}

                <Typography sx={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.55 }}>{project.description}</Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {project.tags.map(t => (
                        <Chip key={t} label={t} size='small' variant='outlined' sx={{ color: '#cbd5e1', borderColor: 'rgba(148,163,184,0.4)' }}/>
                    ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mt: 'auto', pt: 1, flexWrap: 'wrap' }}>
                    {project.url && (
                        <Button
                            variant='contained'
                            endIcon={external ? <OpenInNewIcon sx={{ fontSize: 16 }}/> : undefined}
                            href={project.url}
                            target={external ? '_blank' : undefined}
                            rel='noopener noreferrer'
                            sx={{ flex: '1 1 auto', whiteSpace: 'nowrap', textTransform: 'none', borderRadius: 2, color: '#fff', bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
                        >
                            Open {project.name}
                        </Button>
                    )}
                    <Button
                        variant='outlined'
                        startIcon={<GitHubIcon/>}
                        href={project.repo}
                        target='_blank'
                        rel='noopener noreferrer'
                        sx={{ flex: '1 1 auto', whiteSpace: 'nowrap', textTransform: 'none', borderRadius: 2, color: TEXT, borderColor: 'rgba(148,163,184,0.6)' }}
                    >
                        Code
                    </Button>
                </Box>
            </CardContent>
        </Card>
    )
}

export const ProjectsView: React.FC = () => (
    <Box sx={{ width: '100%', pt: {xs: 1, sm: 2}, pb: 4 }}>
        <Box sx={{ textAlign: 'center', mb: {xs: 3, sm: 4}, px: 2 }}>
            <Typography variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Projects</Typography>
            <Typography sx={{ color: MUTED, fontSize: 14, mt: 1, maxWidth: 560, mx: 'auto' }}>
                Apps I designed and built end to end. The live ones first, then projects you can read on GitHub.
            </Typography>
        </Box>
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr', lg: '1fr 1fr 1fr'},
                gap: 2.5,
                alignItems: 'stretch',
                px: {xs: 1, sm: 0},
            }}
        >
            {PROJECTS.map(p => (
                <ProjectCard key={p.id} project={p}/>
            ))}
        </Box>
    </Box>
)
