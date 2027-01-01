import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, ButtonBase, Typography } from '@mui/material'

/**
 * Shared by Projects and Claude Skills, so both pages work the same way:
 * - Wide screens: a menu that stays at the top while the page scrolls (SectionNav). A click scrolls to that item,
 *   and the highlight follows whichever item is on screen (useSectionSpy).
 * - Phones: no scrolling (PhonePager). A row of icons, or a swipe, swaps the one item on screen.
 */

export type PagerItem = {
    id: string
    name: string
    // The item's icon at a given size in px
    icon: (size: number) => React.ReactNode
}

const TEXT: string = '#e5e7eb'
const MUTED: string = '#9ca3af'

export const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Sections sit this far below the top after a jump, clear of the sticky menu
export const SECTION_ANCHOR = {scrollMarginTop: '88px'}

export const useSectionSpy = (items: PagerItem[], sectionId: (id: string) => string): [string, (id: string) => void] => {
    const [active, setActive] = useState<string>(items[0]?.id ?? '')
    const lockUntil = useRef<number>(0)

    // Follow the item closest to the top of the screen
    useEffect(() => {
        const onScroll = () => {
            if (Date.now() < lockUntil.current) return
            const line = 140
            let current = items[0]?.id ?? ''
            for (const item of items) {
                const el = document.getElementById(sectionId(item.id))
                if (el && el.getBoundingClientRect().top <= line) current = item.id
            }
            // At the very bottom, the last item wins even if it never reaches the line
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1]?.id ?? current
            setActive(current)
        }
        onScroll()
        window.addEventListener('scroll', onScroll, {passive: true})
        return () => window.removeEventListener('scroll', onScroll)
    }, [items, sectionId])

    const pick = (id: string) => {
        setActive(id)
        // Hold the highlight on the picked item while the page scrolls to it
        lockUntil.current = Date.now() + 900
        document.getElementById(sectionId(id))?.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'})
    }

    return [active, pick]
}

export const SectionNav: React.FC<{items: PagerItem[], active: string, onPick: (id: string) => void, label: string}> = ({ items, active, onPick, label }) => {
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
                aria-label={label}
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
                {items.map(item => (
                    <ButtonBase
                        key={item.id}
                        ref={el => { itemRefs.current[item.id] = el }}
                        onClick={() => onPick(item.id)}
                        aria-current={active === item.id ? 'true' : undefined}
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
                            color: active === item.id ? '#fff' : '#cbd5e1',
                            fontSize: 14,
                            fontWeight: 500,
                            whiteSpace: 'nowrap',
                            transition: 'color 0.2s',
                            '&:hover': { color: '#fff' },
                            '&.Mui-focusVisible': { outline: '2px solid #60a5fa', outlineOffset: 2 },
                        }}
                    >
                        {item.icon(24)}
                        {item.name}
                    </ButtonBase>
                ))}
            </Box>
        </Box>
    )
}

export const PhonePager: React.FC<{
    title: string
    items: PagerItem[]
    render: (index: number) => React.ReactNode
}> = ({ title, items, render }) => {
    const [index, setIndex] = useState<number>(0)
    const [direction, setDirection] = useState<1 | -1>(1)
    const touch = useRef<{x: number, y: number} | null>(null)
    const swiped = useRef<boolean>(false)
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
    const current = items[index]
    const panelId = `${title.toLowerCase().replace(/\s+/g, '-')}-panel`

    const go = (next: number, focus = false) => {
        const clamped = Math.max(0, Math.min(items.length - 1, next))
        if (clamped === index) return
        setDirection(clamped > index ? 1 : -1)
        setIndex(clamped)
        if (focus) tabRefs.current[clamped]?.focus()
    }

    return (
        <Box sx={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', px: 0.5 }}>
                <Typography component='h1' sx={{ color: TEXT, fontWeight: 600, fontSize: 22 }}>{title}</Typography>
                <Typography aria-hidden sx={{ color: MUTED, fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>{index + 1} / {items.length}</Typography>
            </Box>

            <Box
                role='tablist'
                aria-label={title}
                onKeyDown={e => {
                    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true) }
                    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true) }
                }}
                sx={{ display: 'flex', justifyContent: items.length > 6 ? 'space-between' : 'center', gap: items.length > 6 ? 0.75 : 1.5, px: 0.25 }}
            >
                {items.map((item, i) => {
                    const selected = i === index
                    return (
                        <ButtonBase
                            key={item.id}
                            ref={el => { tabRefs.current[i] = el }}
                            role='tab'
                            id={`tab-${item.id}`}
                            aria-selected={selected}
                            aria-controls={panelId}
                            aria-label={item.name}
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
                                {item.icon(36)}
                            </Box>
                        </ButtonBase>
                    )
                })}
            </Box>

            <Box
                id={panelId}
                role='tabpanel'
                aria-labelledby={`tab-${current.id}`}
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
                // A swipe that ends on a link or button must not also open it
                onClickCapture={e => {
                    if (swiped.current) { e.preventDefault(); e.stopPropagation() }
                    swiped.current = false
                }}
                // Horizontal swipes belong to the panel, so the browser doesn't take them as "back" or "forward"
                sx={{ flex: 1, minHeight: 0, display: 'flex', touchAction: 'pan-y', overscrollBehaviorX: 'none' }}
            >
                <Box
                    key={current.id}
                    sx={{
                        flex: 1,
                        minHeight: 0,
                        display: 'flex',
                        animation: `${direction === 1 ? 'pagerInRight' : 'pagerInLeft'} 0.28s cubic-bezier(.2,.8,.2,1)`,
                        '@keyframes pagerInRight': { from: { opacity: 0, transform: 'translateX(24px)' }, to: { opacity: 1, transform: 'none' } },
                        '@keyframes pagerInLeft': { from: { opacity: 0, transform: 'translateX(-24px)' }, to: { opacity: 1, transform: 'none' } },
                        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                    }}
                >
                    {render(index)}
                </Box>
            </Box>
        </Box>
    )
}
