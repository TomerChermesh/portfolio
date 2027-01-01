import React, { useEffect, useState } from 'react'
import { Box, Container, CssBaseline, ThemeProvider, createTheme, Theme, useMediaQuery } from '@mui/material'
import './App.css'
import { HomeBubbleGraph } from './components/HomeBubbleGraph'
import { ExperienceView } from './views/ExperienceView'
import { EducationView } from './views/EducationView'
import { BackButton } from './components/BackButton'
import { InterestsBubbleGraph } from './components/InterestsBubbleGraph'
import { PHONE_QUERY, ProjectsView } from './views/ProjectsView'
import { ActivitiesView } from './views/ActivitiesView'
import { SkillsView } from './views/SkillsView'
import { ClaudeSkillsView } from './views/ClaudeSkillsView'
import Footer from './components/Footer'
import { FONT_SANS } from './constants/style'
import { BuyMeCoffeeButton } from './components/BuyMeCoffeeButton'

export type View = | 'home' | 'experience' | 'education' | 'interests' | 'projects' | 'activities' | 'skills' | 'claude-skills'

// Views that can be opened directly by URL, e.g. tomerchermesh.com/#claude-skills
const LINKABLE_VIEWS: View[] = ['claude-skills', 'projects']
const BUBBLE_VIEWS: View[] = ['home', 'interests']

const viewFromHash = (): View => {
    const hash = window.location.hash.slice(1) as View
    return LINKABLE_VIEWS.includes(hash) ? hash : 'home'
}

// One button style for the whole site: pill-shaped like the bubbles, a lit blue primary and a quiet glass secondary
const theme: Theme = createTheme({
    palette: {mode: 'dark', primary: {main: '#3b82f6'}, background: {default: '#020617', paper: '#020617'}},
    typography: {fontFamily: FONT_SANS, button: {textTransform: 'none', fontWeight: 600, letterSpacing: 0}},
    components: {
        MuiButton: {
            defaultProps: {disableElevation: true},
            styleOverrides: {
                root: {
                    borderRadius: 999,
                    minHeight: 44,
                    paddingInline: 22,
                    fontSize: 15,
                    whiteSpace: 'nowrap',
                    transition: 'transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease',
                    '&:active': {transform: 'translateY(1px)'},
                    '&.Mui-focusVisible': {outline: '2px solid #93c5fd', outlineOffset: 2},
                    '& .MuiButton-startIcon > *:nth-of-type(1), & .MuiButton-endIcon > *:nth-of-type(1)': {fontSize: 18},
                },
                contained: {
                    color: '#fff',
                    background: 'linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)',
                    border: '1px solid rgba(147,197,253,0.45)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22), 0 10px 26px -10px rgba(37,99,235,0.85)',
                    '&:hover': {
                        background: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28), 0 12px 30px -10px rgba(59,130,246,0.95)',
                    },
                    '&.Mui-disabled': {color: 'rgba(255,255,255,0.7)', background: '#1e3a8a', border: '1px solid transparent'},
                },
                outlined: {
                    color: '#e5e7eb',
                    background: 'rgba(15,23,42,0.55)',
                    border: '1px solid rgba(96,165,250,0.35)',
                    backdropFilter: 'blur(6px)',
                    '&:hover': {background: 'rgba(30,41,59,0.7)', borderColor: 'rgba(147,197,253,0.75)'},
                },
                text: {color: '#93c5fd', '&:hover': {background: 'rgba(59,130,246,0.1)'}},
            },
        },
    },
})

function App() {
    const [view, setView] = useState<View>(viewFromHash)

    useEffect(() => {
        const hash = LINKABLE_VIEWS.includes(view) ? `#${view}` : ''
        if (window.location.hash !== hash) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`)
        }
    }, [view])

    const goHome = () => setView('home')
    const isPhone = useMediaQuery(PHONE_QUERY, {noSsr: true})
    // Screens that are exactly one screen tall, with nothing to scroll
    const oneScreen = view === 'home' || view === 'experience' || view === 'activities' || view === 'education' || (isPhone && (view === 'projects' || view === 'interests' || view === 'claude-skills'))
    // Card sliders start at the top, so a card that changes height while sliding never jumps
    const topAligned = view === 'experience' || view === 'activities' || view === 'education'

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <Box
                sx={{
                    // Home is exactly one screen tall, with nothing to scroll; other pages grow with their content
                    // One-screen pages are pinned to the visible screen itself (position fixed, inset 0) rather than sized in vh units,
                    // which on iPhone (home screen app, Safari toolbars) can be taller than what is visible and push the footer off screen
                    ...(oneScreen
                        ? {position: 'fixed', inset: 0, overflow: 'hidden', overscrollBehavior: 'none'}
                        : {minHeight: '100dvh'}),
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'radial-gradient(circle at top, #1f2933 0, #05070b 55%, #020308 100%)',
                }}
            >
                <Container component='header' maxWidth='lg' sx={{ position: 'relative', height: {xs: 'calc(52px + env(safe-area-inset-top))', sm: 'calc(64px + env(safe-area-inset-top))'}, pt: 'env(safe-area-inset-top)', flexShrink: 0 }}>
                    {view !== 'home' && <BackButton onClick={goHome}/>}
                    <BuyMeCoffeeButton/>
                </Container>
                <Box
                    component='main'
                    sx={{
                        flex: 1,
                        display: 'flex',
                        // Bubble graphs sit in the middle of the screen. Card pages on phones start at the top, so there is no empty gap above them
                        alignItems: {xs: BUBBLE_VIEWS.includes(view) ? 'center' : 'flex-start', sm: topAligned ? 'flex-start' : 'center'},
                        justifyContent: 'center',
                        pt: {xs: BUBBLE_VIEWS.includes(view) ? 0 : 1, sm: 0},
                        pb: oneScreen ? {xs: 1, sm: 2} : 3,
                        minHeight: 0,
                    }}
                >
                    <Container maxWidth='lg' sx={{ position: 'relative', width: '100%', px: 3, ...(oneScreen && {height: '100%'}) }}>
                        {view === 'home' && (<HomeBubbleGraph onChangeView={setView}/>)}
                        {view !== 'home' && (
                            <Box sx={{ position: 'relative', ...(oneScreen && {height: '100%'}) }}>
                                {view === 'experience' && <ExperienceView/>}
                                {view === 'education' && <EducationView/>}
                                {view === 'interests' && <InterestsBubbleGraph/>}
                                {view === 'projects' && <ProjectsView/>}
                                {view === 'activities' && <ActivitiesView/>}
                                {view === 'skills' && <SkillsView/>}
                                {view === 'claude-skills' && <ClaudeSkillsView/>}
                            </Box>
                        )}
                    </Container>
                </Box>
                <Footer/>
            </Box>
        </ThemeProvider>
    )
}

export default App
