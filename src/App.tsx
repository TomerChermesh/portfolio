import React, { useEffect, useState } from 'react'
import { Box, Container, CssBaseline, ThemeProvider, createTheme, Theme } from '@mui/material'
import './App.css'
import { HomeBubbleGraph } from './components/HomeBubbleGraph'
import { ExperienceView } from './views/ExperienceView'
import { EducationView } from './views/EducationView'
import { BackButton } from './components/BackButton'
import { InterestsBubbleGraph } from './components/InterestsBubbleGraph'
import { ProjectsBubbleGraph } from './components/ProjectsBubbleGraph'
import { ActivitiesView } from './views/ActivitiesView'
import { SkillsView } from './views/SkillsView'
import { ClaudeSkillsView } from './views/ClaudeSkillsView'
import Footer from './components/Footer'
import { BuyMeCoffeeButton } from './components/BuyMeCoffeeButton'

export type View = | 'home' | 'experience' | 'education' | 'interests' | 'projects' | 'activities' | 'skills' | 'claude-skills'

// Views that can be opened directly by URL, e.g. tomerchermesh.com/#claude-skills
const LINKABLE_VIEWS: View[] = ['claude-skills']
const BUBBLE_VIEWS: View[] = ['home', 'interests', 'projects']

const viewFromHash = (): View => {
    const hash = window.location.hash.slice(1) as View
    return LINKABLE_VIEWS.includes(hash) ? hash : 'home'
}

const theme: Theme = createTheme({
    palette: {mode: 'dark', background: {default: '#020617', paper: '#020617'}},
    typography: {fontFamily: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'].join(',')},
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

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'radial-gradient(circle at top, #1f2933 0, #05070b 55%, #020308 100%)',
                }}
            >
                <Container component='header' maxWidth='lg' sx={{ position: 'relative', height: {xs: 52, sm: 64}, flexShrink: 0 }}>
                    {view !== 'home' && <BackButton onClick={goHome}/>}
                    <BuyMeCoffeeButton/>
                </Container>
                <Box
                    component='main'
                    sx={{
                        flex: 1,
                        display: 'flex',
                        // Bubble graphs sit in the middle of the screen. Card pages on phones start at the top, so there is no empty gap above them
                        alignItems: {xs: BUBBLE_VIEWS.includes(view) ? 'center' : 'flex-start', sm: 'center'},
                        justifyContent: 'center',
                        pt: {xs: BUBBLE_VIEWS.includes(view) ? 0 : 1, sm: 0},
                        pb: 3,
                    }}
                >
                    <Container maxWidth='lg' sx={{ position: 'relative', width: '100%', px: {xs: 2, sm: 3} }}>
                        {view === 'home' && (<HomeBubbleGraph onChangeView={setView}/>)}
                        {view !== 'home' && (
                            <Box sx={{ position: 'relative' }}>
                                {view === 'experience' && <ExperienceView/>}
                                {view === 'education' && <EducationView/>}
                                {view === 'interests' && <InterestsBubbleGraph/>}
                                {view === 'projects' && <ProjectsBubbleGraph/>}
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
