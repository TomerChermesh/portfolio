import { FONT_MONO } from '../constants/style'
import React, { useRef, useState, useCallback, useLayoutEffect, RefObject } from 'react'
import { Box, ButtonBase, Card, CardContent, Typography } from '@mui/material'
import type { JobExperience, Role } from '../types/experience'

type props = {
    title: string
    jobsCardsInfo: JobExperience[]
}

// Cards are as tall as their content, pinned to the top, and the page never scrolls.
// If a card is ever taller than the screen (a very short window), only that card scrolls inside
export const JobCardsSlider: React.FC<props> = ({title, jobsCardsInfo}) => {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const scrollRef: RefObject<HTMLDivElement | null> = useRef<HTMLDivElement | null>(null)
    const outerRef = useRef<HTMLDivElement | null>(null)
    const dotsRef = useRef<HTMLDivElement | null>(null)
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    // The slider is as tall as the card on screen (so the dots sit right under it), and never taller than the space left
    const [fit, setFit] = useState<{room: number, row: number} | null>(null)

    useLayoutEffect(() => {
        const outer = outerRef.current
        const card = cardRefs.current[activeIndex]
        if (!outer || !card) return
        const measure = () => {
            const room = Math.max(160, outer.clientHeight - (dotsRef.current?.offsetHeight ?? 0) - 12)
            const row = Math.min(card.scrollHeight, room) + 8
            setFit(prev => (prev?.room === room && prev?.row === row) ? prev : {room, row})
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(outer)
        observer.observe(card)
        return () => observer.disconnect()
    }, [activeIndex])

    const handleScroll = useCallback((): void => {
        const c: HTMLDivElement | null = scrollRef.current
        if (!c) return

        const index: number = Math.round(c.scrollLeft / c.clientWidth)
        if (index !== activeIndex) setActiveIndex(index)
    }, [activeIndex])

    const scrollTo = useCallback((index: number): void => {
        const c: HTMLDivElement | null = scrollRef.current
        if (!c) return

        c.scrollTo({left: index * c.clientWidth, behavior: 'smooth'})
    }, [])

    return (
        <Box ref={outerRef} sx={{pt: {xs: 0.5, sm: 2}, height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column'}}>
            <Box
                ref={scrollRef}
                onScroll={handleScroll}
                sx={{
                    flex: 'none',
                    height: fit ? fit.row : 'auto',
                    transition: 'height 0.25s ease',
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                    overflowX: 'auto',
                    overflowY: 'hidden',
                    scrollSnapType: 'x mandatory',
                    scrollBehavior: 'smooth',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {display: 'none'},
                }}
            >
                <Box sx={{display: 'flex', minWidth: '100%', alignItems: 'flex-start'}}>
                    {jobsCardsInfo.map((company, cardIndex) => (
                        <Box key={company.name}
                             sx={{flex: '0 0 100%', scrollSnapAlign: 'start', px: {xs: 0.5, sm: 1}, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minWidth: 0}}>
                            <Card
                                ref={(el: HTMLDivElement | null) => { cardRefs.current[cardIndex] = el }}
                                sx={{
                                    bgcolor: '#020617',
                                    borderRadius: 3,
                                    border: '1px solid rgba(148,163,184,0.5)',
                                    // No shadow: the slider clips it at its edges, which showed as a grey box behind the card on phones
                                    boxShadow: 'none',
                                    width: {xs: '100%', sm: '80%', md: '65%'},
                                    minWidth: 0,
                                    maxHeight: fit ? fit.room : 'none',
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
                                        fontFamily: FONT_MONO,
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

                                                <Typography sx={{ fontSize: 12, color: '#9ca3af', fontFamily: FONT_MONO }}>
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
                        </Box>
                    ))}
                </Box>
            </Box>

            <Box ref={dotsRef} sx={{ display: 'flex', justifyContent: 'center', gap: 0.25, mt: 0.5, flexShrink: 0 }}>
                {jobsCardsInfo.map((_: JobExperience, index: number) => (
                    <ButtonBase
                        key={index}
                        onClick={() => scrollTo(index)}
                        aria-label={`Show card ${index + 1} of ${jobsCardsInfo.length}`}
                        aria-current={index === activeIndex ? 'true' : undefined}
                        sx={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            '&::after': {
                                content: '""',
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                transition: 'all 0.2s ease',
                                bgcolor: index === activeIndex ? '#e5e7eb' : 'rgba(148,163,184,0.6)',
                                transform: index === activeIndex ? 'scale(1.3)' : 'scale(1)',
                            },
                            '&.Mui-focusVisible': {outline: '2px solid #60a5fa'},
                        }}
                    />
                ))}
            </Box>
        </Box>
    )
}
