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

const theme: Theme = createTheme({
    palette: {mode: 'dark', background: {default: '#020617', paper: '#020617'}},
    typography: {fontFamily: FONT_SANS},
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
    const oneScreen = view === 'home' || view === 'experience' || view === 'activities' || (view === 'projects' && isPhone)
    // Card sliders start at the top, so a card that changes height while sliding never jumps
    const topAligned = view === 'experience' || view === 'activities'

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <Box
                sx={{
                    // Home is exactly one screen tall, with nothing to scroll; other pages grow with their content
                    minHeight: '100vh',
                    ...(oneScreen && {height: '100dvh', overflow: 'hidden', overscrollBehavior: 'none'}),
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
                    <Container maxWidth='lg' sx={{ position: 'relative', width: '100%', px: {xs: 2, sm: 3}, ...(oneScreen && {height: '100%'}) }}>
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
