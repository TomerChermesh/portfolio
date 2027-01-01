import React from 'react'
import { Box, Button, Card, CardContent, Chip, Typography, useMediaQuery } from '@mui/material'
import { PhonePager, SECTION_ANCHOR, SectionNav, useSectionSpy, type PagerItem } from '../components/SectionPager'
import GitHubIcon from '@mui/icons-material/GitHub'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { FONT_MONO } from '../constants/style'
import { PROJECTS, Project } from '../constants/projects'

// Same card language as the Claude Skills page: dark card, thin border, real app icon in a tile
const BORDER: string = '1px solid rgba(148,163,184,0.5)'
const MUTED: string = '#9ca3af'
const TEXT: string = '#e5e7eb'

const host = (url: string): string => url.replace(/^https?:\/\//, '').replace(/\/$/, '').replace(/^\/#/, 'tomerchermesh.com/#')

const AppIcon: React.FC<{project: Project, size?: number}> = ({ project, size = 48 }) => (
    <Box
        component='img'
        src={project.icon}
        alt=''
        sx={{
            width: size,
            height: size,
            borderRadius: `${Math.round(size / 4)}px`,
            flexShrink: 0,
            objectFit: project.iconIsTile ? 'cover' : 'contain',
            p: project.iconIsTile ? 0 : `${Math.round(size / 6)}px`,
            bgcolor: project.iconIsTile ? 'transparent' : 'rgba(15,23,42,0.9)',
            border: project.iconIsTile ? 'none' : '1px solid rgba(148,163,184,0.35)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
        }}
    />
)

const ProjectCard: React.FC<{project: Project, featured?: boolean, flip?: boolean, fill?: boolean}> = ({ project, featured, flip, fill }) => {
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
                ...(fill && {height: '100%', minHeight: 0}),
                transition: 'transform 0.2s ease-out, border-color 0.2s',
                '@media (hover: hover)': { '&:hover': { transform: 'translateY(-3px)', borderColor: 'rgba(148,163,184,0.8)' } },
            }}
        >
            <CardContent sx={fill ? { p: 2, '&:last-child': { pb: 2 }, flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 1.5 } : { p: {xs: 2, sm: featured ? 3 : 2.5}, flex: 1, display: 'grid', gridTemplateColumns: {xs: '1fr', md: featured ? (flip ? '1fr 1.5fr' : '1.5fr 1fr') : '1fr'}, gridTemplateRows: featured ? {md: 'auto 1fr'} : undefined, columnGap: 3, rowGap: 1.5, alignContent: 'start' }}>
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
                        sx={{ display: 'block', borderRadius: 2, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.25)', ...(fill ? { flex: '1 1 0', minHeight: 0 } : { gridColumn: {md: featured ? (flip ? 2 : 1) : 'auto'}, gridRow: {md: featured ? '1 / span 5' : 'auto'}, alignSelf: 'start' }) }}
                    >
                        <Box
                            component='img'
                            src={project.screenshot}
                            alt={`${project.name} screenshot`}
                            loading={fill ? 'eager' : 'lazy'}
                            sx={{ display: 'block', width: '100%', ...(fill ? { height: '100%', objectPosition: 'top' } : { aspectRatio: '16 / 9' }), objectFit: 'cover', transition: 'transform 0.4s ease-out', '@media (hover: hover)': { '&:hover': { transform: 'scale(1.03)' } } }}
                        />
                    </Box>
                )}

                <Typography sx={{ color: '#cbd5e1', fontSize: featured ? 16 : 14, lineHeight: 1.55, flexShrink: 0 }}>{project.description}</Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {project.tags.map(t => (
                        <Chip key={t} label={t} size='small' variant='outlined' sx={{ color: '#cbd5e1', borderColor: 'rgba(148,163,184,0.4)' }}/>
                    ))}
                </Box>

                <Box sx={{ display: 'flex', gap: 1, mt: 'auto', pt: fill ? 0 : 1, flexWrap: 'wrap', alignSelf: fill ? 'stretch' : 'end' }}>
                    {project.url && (
                        <Button
                            variant='contained'
                            endIcon={external ? <OpenInNewIcon/> : undefined}
                            href={project.url}
                            target={external ? '_blank' : undefined}
                            rel='noopener noreferrer'
                            sx={{ flex: '1 1 auto' }}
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
                        sx={{ flex: '1 1 auto' }}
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
                <Button variant='text' href={project.url}>Open {project.name}</Button>
            )}
            <Button variant='outlined' startIcon={<GitHubIcon/>} href={project.repo} target='_blank' rel='noopener noreferrer'>
                View code
            </Button>
        </Box>
    </Box>
)

const sectionId = (id: string): string => `project-${id}`

const PROJECT_ITEMS: PagerItem[] = PROJECTS.map(p => ({id: p.id, name: p.name, icon: (size: number) => <AppIcon project={p} size={size}/>}))

/** Phones: no scrolling. The icons (or a swipe) swap the one project on screen */
const PhoneProjects: React.FC = () => (
    <PhonePager title='Projects' items={PROJECT_ITEMS} render={i => <ProjectCard project={PROJECTS[i]} fill/>}/>
)

const DesktopProjects: React.FC = () => {
    const withShots: Project[] = PROJECTS.filter(p => p.screenshot && p.url)
    // The two newest apps get a wide card each, the screenshot on alternating sides; the rest share a 2-column grid
    const featured = withShots.slice(0, 2)
    const apps = withShots.slice(2)
    const others: Project[] = PROJECTS.filter(p => !withShots.includes(p))
    const [active, pick] = useSectionSpy(PROJECT_ITEMS, sectionId)
    const anchor = SECTION_ANCHOR

    return (
        <Box sx={{ width: '100%', pt: 2, pb: 4 }}>
            <Box sx={{ mb: 3, maxWidth: 620 }}>
                <Typography component='h1' variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Projects</Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, mt: 1 }}>
                    Apps I designed and built on my own. Open the live ones, or read the code on GitHub.
                </Typography>
            </Box>
            <SectionNav items={PROJECT_ITEMS} active={active} onPick={pick} label='Projects'/>
            <Box sx={{ display: 'grid', gap: 2.5 }}>
                {featured.map((p, i) => <Box key={p.id} id={sectionId(p.id)} sx={anchor}><ProjectCard project={p} featured flip={i % 2 === 1}/></Box>)}
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2.5, alignItems: 'stretch', mt: 2.5 }}>
                {apps.map(p => <Box key={p.id} id={sectionId(p.id)} sx={{ ...anchor, display: 'flex' }}><ProjectCard project={p}/></Box>)}
            </Box>
            <Typography component='h2' sx={{ color: TEXT, fontWeight: 600, fontSize: 18, mt: 6, mb: 1 }}>More projects</Typography>
            <Box>
                {others.map(p => <Box key={p.id} id={sectionId(p.id)} sx={anchor}><ProjectRow project={p}/></Box>)}
            </Box>
        </Box>
    )
}

export const PHONE_QUERY = '(max-width: 599.95px)'

export const ProjectsView: React.FC = () => {
    const isPhone = useMediaQuery(PHONE_QUERY, {noSsr: true})
    return isPhone ? <PhoneProjects/> : <DesktopProjects/>
}
