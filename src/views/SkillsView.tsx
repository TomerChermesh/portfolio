import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { SkillCard } from '../components/SkillsCard'
import { SkillCategory } from '../types/skill'
import {
    AI_AGENT_SKILLS_LOGO,
    AWS_LOGO,
    AZURE_OPENAI_LOGO,
    BIGQUERY_LOGO,
    C_SHARP_LOGO,
    CI_CD_LOGO,
    CSS_LOGO,
    DOCKER_LOGO,
    FASTAPI_LOGO,
    FIREBASE_LOGO,
    FLASK_LOGO,
    GCP_LOGO,
    GIT_LOGO,
    GRAFANA_LOGO,
    HTML_LOGO,
    JAVA_LOGO,
    JAVASCRIPT_LOGO,
    JIRA_LOGO,
    MICROSOFT_OFFICE_LOGO,
    MONGODB_LOGO,
    PHOTOSHOP_LOGO,
    POSTGRESQL_LOGO,
    PYTHON_LOGO,
    PYQT_LOGO,
    REACT_LOGO,
    REDUX_LOGO,
    SQL_LOGO,
    STUDIO_3T_LOGO,
    TRELLO_LOGO,
    TYPESCRIPT_LOGO
} from '../constants/skillsLogos'

const skills: SkillCategory[] = [
    {
        title: 'Programming Languages',
        logos: [
            { id: 'pl-1', icon: PYTHON_LOGO, label: 'Python' },
            { id: 'pl-2', icon: C_SHARP_LOGO, label: 'C#' },
            { id: 'pl-3', icon: JAVA_LOGO, label: 'Java' },
            { id: 'pl-4', icon: JAVASCRIPT_LOGO, label: 'JavaScript' },
            { id: 'pl-5', icon: TYPESCRIPT_LOGO, label: 'TypeScript' },
            { id: 'pl-6', icon: SQL_LOGO, label: 'SQL' }
        ]
    },
    {
        title: 'Frameworks',
        logos: [
            { id: 'fw-1', icon: REACT_LOGO, label: 'React' },
            { id: 'fw-2', icon: FASTAPI_LOGO, label: 'FastAPI' },
            { id: 'fw-3', icon: FLASK_LOGO, label: 'Flask' },
            { id: 'fw-4', icon: REDUX_LOGO, label: 'Redux' },
            { id: 'fw-5', icon: PYQT_LOGO, label: 'PyQt' }
        ]
    },
    {
        title: 'Databases',
        logos: [
            { id: 'db-1', icon: POSTGRESQL_LOGO, label: 'PostgreSQL' },
            { id: 'db-2', icon: MONGODB_LOGO, label: 'MongoDB' },
            { id: 'db-3', icon: BIGQUERY_LOGO, label: 'BigQuery' },
            { id: 'db-4', icon: STUDIO_3T_LOGO, label: 'Studio 3T' }
        ]
    },
    {
        title: 'Cloud & DevOps',
        logos: [
            { id: 'dc-1', icon: DOCKER_LOGO, label: 'Docker' },
            { id: 'dc-2', icon: AWS_LOGO, label: 'AWS' },
            { id: 'dc-3', icon: GCP_LOGO, label: 'GCP (Google Cloud Platform)' },
            { id: 'dc-4', icon: FIREBASE_LOGO, label: 'Firebase' },
            { id: 'dc-5', icon: AZURE_OPENAI_LOGO, label: 'Azure OpenAI' },
            { id: 'dc-6', icon: CI_CD_LOGO, label: 'CI/CD' }
        ]
    },
    {
        title: 'Web Development & Design',
        logos: [
            { id: 'wd-1', icon: HTML_LOGO, label: 'HTML' },
            { id: 'wd-2', icon: CSS_LOGO, label: 'CSS' },
            { id: 'wd-3', icon: PHOTOSHOP_LOGO, label: 'Photoshop' }
        ]
    },
    {
        title: 'Tools & Collaboration',
        logos: [
            { id: 't-1', icon: GIT_LOGO, label: 'Git' },
            { id: 't-2', icon: GRAFANA_LOGO, label: 'Grafana' },
            { id: 't-3', icon: JIRA_LOGO, label: 'Jira' },
            { id: 't-4', icon: TRELLO_LOGO, label: 'Trello' },
            { id: 't-5', icon: MICROSOFT_OFFICE_LOGO, label: 'Microsoft Office' },
            { id: 't-6', icon: AI_AGENT_SKILLS_LOGO, label: 'AI Agent & Skills' }
        ]
    }
]


const canHover = (): boolean => window.matchMedia('(hover: hover)').matches

export const SkillsView: React.FC = () => {
    const [activeId, setActiveId] = useState<string | null>(null)
    const touch: boolean = !canHover()

    // Desktop: hover shows the name. Touch screens: a tap shows it, tapping the same icon again hides it.
    const handleHover = (id: string): void => {
        if (canHover()) setActiveId(id)
    }

    const handleLeave = (): void => {
        if (canHover()) setActiveId(null)
    }

    const handleTap = (id: string): void => {
        if (!canHover()) setActiveId(current => current === id ? null : id)
    }

    const activeSkill = skills
        .flatMap(category => category.logos)
        .find(logo => logo.id === activeId)

    return (
        <Box sx={{ width: '100%', pb: {xs: 8, sm: 0}, pt: {xs: 0, sm: 6} }}>
            <Box
                sx={{
                    width: '100%',
                    display: 'grid',
                    gridTemplateColumns: {xs: '1fr 1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr'},
                    columnGap: {xs: 0.5, sm: 1},
                    rowGap: {xs: 0.75, sm: 2},
                    justifyItems: 'center',
                    maxWidth: {xs: '100%', sm: '600px', md: '900px'},
                    mx: 'auto',
                    px: {xs: 0.5, sm: 0},
                    pt: {xs: 3, sm: 6},
                }}
            >
                {skills.map(category => (
                    <SkillCard
                        key={category.title}
                        title={category.title}
                        logos={category.logos}
                        activeId={activeId}
                        onHover={handleHover}
                        onLeave={handleLeave}
                        onTap={handleTap}
                    />
                ))}
            </Box>

            <Box
                aria-live='polite'
                sx={{
                    mt: {xs: 3.5, sm: 6},
                    minHeight: {xs: 36, sm: 40},
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    px: 2,
                }}
            >
                {activeSkill ? (
                    <Typography
                        variant='h6'
                        sx={{
                            color: '#e5e7eb',
                            fontFamily: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'].join(','),
                            px: 2.5,
                            py: 0.5,
                            borderRadius: 999,
                            border: '1px solid rgba(59,130,246,0.4)',
                            bgcolor: 'rgba(15,23,42,0.85)',
                        }}
                    >
                        {activeSkill.label}
                    </Typography>
                ) : touch && (
                    <Typography sx={{ color: '#9ca3af', fontSize: 13 }}>Tap an icon to see its name</Typography>
                )}
            </Box>
        </Box>
    )
}
