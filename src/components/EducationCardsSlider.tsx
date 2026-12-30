import { FONT_MONO } from '../constants/style'
import React from 'react'
import { Box, Card, CardContent, Typography } from '@mui/material'
import { Carousel } from './Carousel'
import type { Course, EducationExperience } from '../types/experience'

type props = {
    title: string
    educationCardsInfo: EducationExperience[]
}

// Same carousel as the experience cards (see Carousel)
export const EducationCardsSlider: React.FC<props> = ({title, educationCardsInfo}) => (
    <Carousel
        label={title}
        slideLabels={educationCardsInfo.map(item => item.name)}
        slides={educationCardsInfo.map((school) => (
                            <Card key={school.name}
                                sx={{
                                    bgcolor: '#020617',
                                    borderRadius: 3,
                                    border: '1px solid rgba(148,163,184,0.5)',
                                    // No shadow: the slider clips it at its edges, which showed as a grey box behind the card on phones
                                    boxShadow: 'none',
                                    width: '100%',
                                    minWidth: 0,
                                    maxHeight: 'var(--carousel-room)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    overflowY: 'auto',
                                    scrollbarWidth: 'thin',
                                }}
                            >
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                        px: 1.5,
                                        py: 1,
                                        borderBottom: '1px solid rgba(30,64,175,0.5)',
                                        fontSize: 12,
                                        color: '#9ca3af',
                                        bgcolor: '#020617',
                                        flexShrink: 0,
                                    }}
                                >
                                    <Box className='dot red'/>
                                    <Box className='dot yellow'/>
                                    <Box className='dot green'/>
                                    <Typography noWrap sx={{ml: 1, minWidth: 0, fontFamily: FONT_MONO, fontSize: 15}}>~/tomerchermesh/{title}</Typography>
                                </Box>

                                <CardContent
                                    sx={{
                                                                                fontSize: 16,
                                        // Room under the last line so it never sits on the card border
                                        pb: 3,
                                        '&:last-child': { pb: 3 },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1,
                                            flexWrap: 'wrap',
                                            justifyContent: 'space-between'
                                    }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                            {school.link ? (
                                                <Typography
                                                    sx={{
                                                        fontWeight: 600,
                                                        color: '#e5e7eb',
                                                        mb: 0.5,
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: 0.5,
                                                        textDecoration: 'none',
                                                        cursor: 'pointer',
                                                        '&:hover': {textDecoration: 'underline'}
                                                    }}
                                                    component='a'
                                                    href={school.link}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                >
                                                    {school.name}
                                                    <Box component='span' sx={{fontSize: 12}}>↗</Box>
                                                </Typography>
                                            ) : (
                                                <Typography sx={{fontWeight: 600, color: '#e5e7eb', mb: 0.5}}>
                                                    {school.name}
                                                </Typography>
                                            )}
                                            {school.isCurrent && (
                                                <Box
                                                    sx={{
                                                        px: 1,
                                                        py: 0.2,
                                                        bgcolor: 'rgba(34,197,94,0.15)',
                                                        border: '1px solid rgba(34,197,94,0.4)',
                                                        color: '#4ade80',
                                                        fontSize: 10,
                                                        borderRadius: '6px',
                                                        fontWeight: 500,
                                                    }}
                                                >
                                                    Current
                                                </Box>
                                            )}
                                        </Box>

                                        {school.logo && (
                                            <Box
                                                component='a'
                                                href={school.link || undefined}
                                                target={school.link ? '_blank' : undefined}
                                                rel={school.link ? 'noopener noreferrer' : undefined}
                                                sx={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: 2,
                                                    border: '1px solid rgba(148,163,184,0.5)',
                                                    width: 50,
                                                    height: 50,
                                                    overflow: 'hidden',
                                                    bgcolor: '#020617'
                                                }}
                                            >
                                                <Box
                                                    component='img'
                                                    src={new URL(
                                                        `../assets/images/${school.logo}`,
                                                        import.meta.url
                                                    ).href}
                                                    alt={`${school.name} logo`}
                                                    sx={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'contain',
                                                        transition: 'transform 0.2s ease',
                                                        '&:hover': { transform: 'scale(1.07)' }
                                                }}
                                                />
                                            </Box>
                                        )}
                                    </Box>

                                    <Typography sx={{ fontSize: 14, color: '#cbd5f5', mb: 1 }}>
                                            {school.degree}
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: '#9ca3af', mb: 1.5}}>
                                        {school.location}
                                    </Typography>

                                    <Typography
                                        className='entry-title'
                                        sx={{ color: '#e5e7eb', fontSize: 14, fontWeight: 400, mb: 0.5 }}
                                    >
                                        <u>Relevant Coursework:</u>
                                    </Typography>
                                    {school.courses.map(( course: Course, index: number) => (
                                        <Typography
                                            key={index}
                                            className='entry-body'
                                            sx={{ fontSize: 12, color: '#d1d5db', width: '100%' }}
                                        >
                                            • <b>{course.name}</b>: {course.grade}
                                        </Typography>
                                    ))}

                                    {school.additionalInfoLink ? (
                                        <Typography
                                        className='entry-body'
                                            sx={{
                                                fontSize: 12,
                                                mt: 1.5,
                                                color: '#d1d5db',
                                                width: '100%',
                                                cursor: 'pointer',
                                                '&:hover': {textDecoration: 'underline'}
                                            }}
                                            component='a'
                                            href={school.additionalInfoLink}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                        >
                                            {school.additionalInfo}
                                            <Box component='span' sx={{ fontSize: 12 }}>↗</Box>
                                        </Typography>
                                    ) : (
                                        <Typography sx={{ fontSize: 12, color: '#d1d5db', width: '100%', mt: 1.5,}}>
                                            {school.additionalInfo}
                                        </Typography>
                                    )}
                                </CardContent>
                            </Card>
        ))}
    />
)
