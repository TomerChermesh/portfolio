import { FONT_MONO } from '../constants/style'
import React from 'react'
import { Box, Card, CardContent, Typography } from '@mui/material'
import { Carousel } from './Carousel'
import type { JobExperience, Role } from '../types/experience'

type props = {
    title: string
    jobsCardsInfo: JobExperience[]
}

// Cards move in a carousel (see Carousel): as tall as their content, pinned to the top, and the page never scrolls
export const JobCardsSlider: React.FC<props> = ({title, jobsCardsInfo}) => (
    <Carousel
        label={title}
        slideLabels={jobsCardsInfo.map(item => item.name)}
        slides={jobsCardsInfo.map((company) => (
                            <Card key={company.name}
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
                                        py: {xs: 0.75, sm: 1},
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
                                        pb: {xs: 2, sm: 2.5},
                                        '&:last-child': { pb: {xs: 2, sm: 2.5} },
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
                                            {company.link ? (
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
                                                    href={company.link}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                >
                                                    {company.name}
                                                    <Box component='span' sx={{fontSize: 12}}>↗</Box>
                                                </Typography>
                                            ) : (
                                                <Typography sx={{fontWeight: 600, color: '#e5e7eb', mb: 0.5}}>
                                                    {company.name}
                                                </Typography>
                                            )}
                                            {company.isCurrent && (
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

                                        {company.logo && (
                                            <Box
                                                component='a'
                                                href={company.link || undefined}
                                                target={company.link ? '_blank' : undefined}
                                                rel={company.link ? 'noopener noreferrer' : undefined}
                                                sx={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    borderRadius: 2,
                                                    border: '1px solid rgba(148,163,184,0.5)',
                                                    width: {xs: 36, sm: 50},
                                                    height: {xs: 36, sm: 50},
                                                    overflow: 'hidden',
                                                    bgcolor: '#020617'
                                                }}
                                            >
                                                <Box
                                                    component='img'
                                                    src={new URL(
                                                        `../assets/images/${company.logo}`,
                                                        import.meta.url
                                                    ).href}
                                                    alt={`${company.name} logo`}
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

                                    <Typography sx={{ fontSize: 12, color: '#9ca3af', mb: company.intro ? 1 : 1.5 }}>
                                        {company.location}
                                    </Typography>

                                    {company.intro?.trim()?.length > 0 && (
                                        <Typography sx={{ fontSize: 12, color: '#cbd5f5', mb: 1.5 }}>
                                            {company.intro}
                                        </Typography>
                                    )}

                                    {company.roles.map((role: Role) => {
                                        const lines: string[] = role.description
                                            ? role.description
                                                .split('\n')
                                                .map((line: string) => line.trim())
                                                .filter((line: string): boolean => line.length > 0)
                                            : []
                                        return (
                                            <Box key={`${role.name}-${role.years}`} sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                columnGap: 1,
                                                rowGap: {xs: 0.5, sm: 0.75},
                                                flexWrap: 'wrap',
                                                mb: {xs: 1, sm: 1.5},
                                                '&:last-child': { mb: 0 },
                                            }}>
                                                <Typography
                                                    className='entry-title'
                                                    sx={{ color: '#e5e7eb', fontWeight: 600 }}
                                                >
                                                    {role.name}
                                                </Typography>

                                                <Typography sx={{ fontSize: 12, color: '#9ca3af', fontVariantNumeric: 'tabular-nums' }}>
                                                    {role.years}
                                                </Typography>

                                                {lines.map((line: string, index: number) => (
                                                    <Typography
                                                        key={index}
                                                        className='entry-body'
                                                        sx={{ fontSize: 12, lineHeight: {xs: 1.45, sm: 1.5}, color: '#d1d5db', width: '100%' }}
                                                    >
                                                        {`• ${line.replace(/^-+\s*/, '')}`}
                                                    </Typography>
                                                ))}
                                            </Box>
                                        )
                                    })}
                                </CardContent>
                            </Card>
        ))}
    />
)
