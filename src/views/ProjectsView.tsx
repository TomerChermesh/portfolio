import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, Button, ButtonBase, Card, CardContent, Chip, Typography, useMediaQuery } from '@mui/material'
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

const sectionId = (id: string): string => `project-${id}`

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Wide screens: a menu that stays at the top while the page scrolls. A click scrolls to that project,
 * and the highlight follows whichever project is on screen.
 */
const DesktopProjectNav: React.FC<{active: string, onPick: (id: string) => void}> = ({ active, onPick }) => {
    const barRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
    const [pill, setPill] = useState<{left: number, width: number} | null>(null)

    // The highlight slides to the active item, measured from the item itself
    useLayoutEffect(() => {
        const place = () => {
            const el = itemRefs.current[active]
            if (el) setPill({left: el.offsetLeft, width: el.offsetWidth})
        }
        place()
        window.addEventListener('resize', place)
        return () => window.removeEventListener('resize', place)
    }, [active])

    // Keep the active item visible when the bar is narrower than its items
    useEffect(() => {
        const el = itemRefs.current[active]
        const bar = barRef.current
        if (el && bar && bar.scrollWidth > bar.clientWidth) {
            bar.scrollTo({left: el.offsetLeft - bar.clientWidth / 2 + el.offsetWidth / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth'})
        }
    }, [active])

    return (
        <Box sx={{ position: 'sticky', top: 12, zIndex: 5, mb: 3, display: 'flex', justifyContent: 'center' }}>
            <Box
                component='nav'
                aria-label='Projects'
                ref={barRef}
                sx={{
                    position: 'relative',
                    display: 'flex',
                    gap: 0.5,
                    p: 0.75,
                    maxWidth: '100%',
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': { display: 'none' },
                    borderRadius: 999,
                    border: '1px solid rgba(148,163,184,0.3)',
                    bgcolor: 'rgba(2,6,23,0.82)',
                    backdropFilter: 'blur(10px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
                }}
            >
                {pill && (
                    <Box
                        aria-hidden
                        sx={{
                            position: 'absolute',
                            top: 6,
                            bottom: 6,
                            left: pill.left,
                            width: pill.width,
                            borderRadius: 999,
                            bgcolor: 'rgba(37,99,235,0.22)',
                            border: '1px solid rgba(96,165,250,0.55)',
                            transition: 'left 0.3s cubic-bezier(.2,.8,.2,1), width 0.3s cubic-bezier(.2,.8,.2,1)',
                            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                        }}
                    />
                )}
                {PROJECTS.map(p => (
                    <ButtonBase
                        key={p.id}
                        ref={el => { itemRefs.current[p.id] = el }}
                        onClick={() => onPick(p.id)}
                        aria-current={active === p.id ? 'true' : undefined}
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            pl: 0.75,
                            pr: 1.75,
                            py: 0.75,
                            borderRadius: 999,
                            flexShrink: 0,
                            color: active === p.id ? '#fff' : '#cbd5e1',
                            fontSize: 14,
                            fontWeight: 500,
                            whiteSpace: 'nowrap',
                            transition: 'color 0.2s',
                            '&:hover': { color: '#fff' },
                            '&.Mui-focusVisible': { outline: '2px solid #60a5fa', outlineOffset: 2 },
                        }}
                    >
                        <AppIcon project={p} size={24}/>
                        {p.name}
                    </ButtonBase>
                ))}
            </Box>
        </Box>
    )
}

/** Phones: no scrolling. The menu (or a swipe) swaps the one project on screen */
const PhoneProjects: React.FC = () => {
    const [index, setIndex] = useState<number>(0)
    const [direction, setDirection] = useState<1 | -1>(1)
    const touch = useRef<{x: number, y: number} | null>(null)
    const swiped = useRef<boolean>(false)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
    const project = PROJECTS[index]

    const go = (next: number, focus = false) => {
        const clamped = Math.max(0, Math.min(PROJECTS.length - 1, next))
        if (clamped === index) return
        setDirection(clamped > index ? 1 : -1)
        setIndex(clamped)
        if (focus) tabRefs.current[clamped]?.focus()
    }

    return (
        <Box sx={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', px: 0.5 }}>
                <Typography component='h1' sx={{ color: TEXT, fontWeight: 600, fontSize: 22 }}>Projects</Typography>
                <Typography aria-hidden sx={{ color: MUTED, fontSize: 13, fontFamily: FONT_MONO }}>{index + 1} / {PROJECTS.length}</Typography>
            </Box>

            <Box
                role='tablist'
                aria-label='Projects'
                onKeyDown={e => {
                    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true) }
                    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true) }
                }}
                sx={{ display: 'flex', justifyContent: 'space-between', gap: 0.75, px: 0.25 }}
            >
                {PROJECTS.map((p, i) => {
                    const selected = i === index
                    return (
                        <ButtonBase
                            key={p.id}
                            ref={el => { tabRefs.current[i] = el }}
                            role='tab'
                            id={`tab-${p.id}`}
                            aria-selected={selected}
                            aria-controls='project-panel'
                            aria-label={p.name}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => go(i)}
                            sx={{
                                flex: '1 1 0',
                                minWidth: 0,
                                maxWidth: 46,
                                p: '2px',
                                borderRadius: '12px',
                                border: '2px solid',
                                borderColor: selected ? '#60a5fa' : 'transparent',
                                opacity: selected ? 1 : 0.6,
                                transform: selected ? 'scale(1.06)' : 'none',
                                transition: 'opacity 0.2s, transform 0.2s, border-color 0.2s',
                                '&.Mui-focusVisible': { outline: '2px solid #93c5fd', outlineOffset: 2 },
                            }}
                        >
                            <Box sx={{ width: '100%', aspectRatio: '1', '& img': { width: '100% !important', height: '100% !important' } }}>
                                <AppIcon project={p} size={36}/>
                            </Box>
                        </ButtonBase>
                    )
                })}
            </Box>

            <Box
                id='project-panel'
                role='tabpanel'
                aria-labelledby={`tab-${project.id}`}
                onTouchStart={e => { touch.current = {x: e.touches[0].clientX, y: e.touches[0].clientY}; swiped.current = false }}
                onTouchEnd={e => {
                    const start = touch.current
                    touch.current = null
                    if (!start) return
                    const dx = e.changedTouches[0].clientX - start.x
                    const dy = e.changedTouches[0].clientY - start.y
                    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) swiped.current = true
                    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1))
                }}
                // A swipe that ends on the screenshot or a button must not also open it
                onClickCapture={e => {
                    if (swiped.current) { e.preventDefault(); e.stopPropagation() }
                    swiped.current = false
                }}
                // Horizontal swipes belong to the panel, so the browser doesn't take them as "back" or "forward"
                sx={{ flex: 1, minHeight: 0, display: 'flex', touchAction: 'pan-y', overscrollBehaviorX: 'none' }}
            >
                <Box
                    key={project.id}
                    sx={{
                        flex: 1,
                        minHeight: 0,
                        display: 'flex',
                        animation: `${direction === 1 ? 'projectInRight' : 'projectInLeft'} 0.28s cubic-bezier(.2,.8,.2,1)`,
                        '@keyframes projectInRight': { from: { opacity: 0, transform: 'translateX(24px)' }, to: { opacity: 1, transform: 'none' } },
                        '@keyframes projectInLeft': { from: { opacity: 0, transform: 'translateX(-24px)' }, to: { opacity: 1, transform: 'none' } },
                        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                    }}
                >
                    <ProjectCard project={project} fill/>
                </Box>
            </Box>
        </Box>
    )
}

const DesktopProjects: React.FC = () => {
    const withShots: Project[] = PROJECTS.filter(p => p.screenshot && p.url)
    // The two newest apps get a wide card each, the screenshot on alternating sides; the rest share a 2-column grid
    const featured = withShots.slice(0, 2)
    const apps = withShots.slice(2)
    const others: Project[] = PROJECTS.filter(p => !withShots.includes(p))
    const [active, setActive] = useState<string>(PROJECTS[0].id)
    const lockUntil = useRef<number>(0)

    // Follow the project closest to the top of the screen
    useEffect(() => {
        const onScroll = () => {
            if (Date.now() < lockUntil.current) return
            const line = 140
            let current = PROJECTS[0].id
            for (const p of PROJECTS) {
                const el = document.getElementById(sectionId(p.id))
                if (el && el.getBoundingClientRect().top <= line) current = p.id
            }
            // At the very bottom, the last project wins even if it never reaches the line
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = PROJECTS[PROJECTS.length - 1].id
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, {passive: true})
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const pick = (id: string) => {
        setActive(id)
        // Hold the highlight on the picked project while the page scrolls to it
        lockUntil.current = Date.now() + 900
        document.getElementById(sectionId(id))?.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'})
    }

    const anchor = {scrollMarginTop: '88px'}

    return (
        <Box sx={{ width: '100%', pt: 2, pb: 4 }}>
            <Box sx={{ mb: 3, maxWidth: 620 }}>
                <Typography component='h1' variant='h5' sx={{ color: TEXT, fontWeight: 600 }}>Projects</Typography>
                <Typography sx={{ color: MUTED, fontSize: 15, mt: 1 }}>
                    Apps I designed and built on my own. Open the live ones, or read the code on GitHub.
                </Typography>
            </Box>
            <DesktopProjectNav active={active} onPick={pick}/>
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
