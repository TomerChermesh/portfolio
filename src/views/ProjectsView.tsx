import React from 'react'
import { Box, Button, Card, CardContent, Chip, Typography } from '@mui/material'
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

const ProjectCard: React.FC<{project: Project, featured?: boolean, flip?: boolean}> = ({ project, featured, flip }) => {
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
            <CardContent sx={{ p: {xs: 2, sm: featured ? 3 : 2.5}, flex: 1, display: 'grid', gridTemplateColumns: {xs: '1fr', md: featured ? (flip ? '1fr 1.5fr' : '1.5fr 1fr') : '1fr'}, gridTemplateRows: featured ? {md: 'auto 1fr'} : undefined, columnGap: 3, rowGap: 1.5, alignContent: 'start' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                    <AppIcon project={project}/>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography sx={{ color: TEXT, fontWeight: 600, fontSize: 17 }}>{project.name}</Typography>
                        <Typography noWrap sx={{ color: MUTED, fontSize: 12, fontFamily: FONT_MONO }}>
                            {project.url ? host(project.url) : 'Code on GitHub'}
                        </Typography>
                    </Box>
                </Box>

                {project.screenshot && (
                    <Box
                        component='a'
                        href={project.url ?? project.repo}
                        target={external || !project.url ? '_blank' : undefined}
                        rel='noopener noreferrer'
                        aria-label={`Open ${project.name}`}
                        sx={{ display: 'block', borderRadius: 2, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.25)', gridColumn: {md: featured ? (flip ? 2 : 1) : 'auto'}, gridRow: {md: featured ? '1 / span 5' : 'auto'}, alignSelf: 'start' }}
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

                <Typography sx={{ color: '#cbd5e1', fontSize: featured ? 16 : 14, lineHeight: 1.55 }}>{project.description}</Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {project.tags.map(t => (
                        <Chip key={t} label={t} size='small' variant='outlined' sx={{ color: '#cbd5e1', borderColor: 'rgba(148,163,184,0.4)' }}/>
                    ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mt: 'auto', pt: 1, flexWrap: 'wrap', alignSelf: 'end' }}>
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
                        View code
                    </Button>
                </Box>
            </CardContent>
        </Card>
    )
}

const ProjectRow: React.FC<{project: Project}> = ({ project }) => (
    <Box sx={{ display: 'flex', alignItems: {xs: 'flex-start', sm: 'center'}, flexDirection: {xs: 'column', sm: 'row'}, gap: 2, py: 2.25, borderTop: '1px solid rgba(148,163,184,0.2)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1, minWidth: 0 }}>
            <AppIcon project={project}/>
            <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ color: TEXT, fontWeight: 600, fontSize: 16 }}>{project.name}</Typography>
                <Typography sx={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.5 }}>{project.description}</Typography>
            </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, flexShrink: 0, pl: {xs: 7.5, sm: 0} }}>
            {project.url && (
                <Button variant='text' href={project.url} sx={{ textTransform: 'none', color: '#93c5fd' }}>Open {project.name}</Button>
            )}
            <Button variant='outlined' startIcon={<GitHubIcon/>} href={project.repo} target='_blank' rel='noopener noreferrer' sx={{ whiteSpace: 'nowrap', textTransform: 'none', borderRadius: 2, color: TEXT, borderColor: 'rgba(148,163,184,0.6)' }}>
                View code
            </Button>
        </Box>
    </Box>
)

export const ProjectsView: React.FC = () => {
    const withShots: Project[] = PROJECTS.filter(p => p.screenshot && p.url)
    // The two newest apps get a wide card each, the screenshot on alternating sides; the rest share a 2-column grid
    const featured = withShots.slice(0, 2)
    const apps = withShots.slice(2)
    const others: Project[] = PROJECTS.filter(p => !withShots.includes(p))
    return (
        <Box sx={{ width: '100%', pt: {xs: 1, sm: 2}, pb: 4, px: {xs: 1, sm: 0} }}>
            <Box sx={{ mb: {xs: 3, sm: 4}, maxWidth: 620 }}>
                <Typography component='h1' variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Projects</Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, mt: 1 }}>
                    Apps I designed and built on my own. Open the live ones, or read the code on GitHub.
                </Typography>
            </Box>
            <Box sx={{ display: 'grid', gap: 2.5 }}>
                {featured.map((p, i) => <ProjectCard key={p.id} project={p} featured flip={i % 2 === 1}/>)}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: {xs: '1fr', sm: '1fr 1fr'}, gap: 2.5, alignItems: 'stretch', mt: 2.5 }}>
                {apps.map(p => <ProjectCard key={p.id} project={p}/>)}
            </Box>
            <Typography component='h2' sx={{ color: TEXT, fontWeight: 600, fontSize: 18, mt: {xs: 5, sm: 6}, mb: 1 }}>More projects</Typography>
            <Box>
                {others.map(p => <ProjectRow key={p.id} project={p}/>)}
            </Box>
        </Box>
    )
}
