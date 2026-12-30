import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, ButtonBase, useMediaQuery } from '@mui/material'

/**
 * A card carousel that moves with the finger (or mouse), 1:1, and settles with momentum:
 * a short flick or dragging past a fifth of a card goes to the next one; anything less springs back.
 * The cards next to the current one peek in at the sides, a little smaller and dimmer, and a tap on one brings it over.
 * Vertical swipes are left to the browser, so a tall card can still scroll inside.
 *
 * Sizing: the carousel is as tall as the current card (the dots sit right under it) and never taller than the space it is given.
 * Each slide gets that space as --carousel-room, so a card can cap its height with max-height: var(--carousel-room) and scroll inside.
 */

const SETTLE = 'transform 0.5s cubic-bezier(.22,.9,.24,1)'
const AXIS_LOCK_PX = 8

type Props = {
    slides: React.ReactNode[]
    label: string
    slideLabels?: string[]
}

export const Carousel: React.FC<Props> = ({ slides, label, slideLabels }) => {
    const n = slides.length
    const isPhone = useMediaQuery('(max-width: 599.95px)', {noSsr: true})

    const outerRef = useRef<HTMLDivElement>(null)
    const viewportRef = useRef<HTMLDivElement>(null)
    const dotsRef = useRef<HTMLDivElement>(null)
    const slideRefs = useRef<(HTMLDivElement | null)[]>([])

    const [index, setIndex] = useState<number>(0)
    const [offset, setOffset] = useState<number>(0)
    const [dragging, setDragging] = useState<boolean>(false)
    const [width, setWidth] = useState<number>(0)
    const [room, setRoom] = useState<number>(0)
    const [height, setHeight] = useState<number | null>(null)

    const gesture = useRef<{x: number, y: number, axis: 'x' | 'y' | null, samples: {x: number, t: number}[], id: number} | null>(null)
    const moved = useRef<boolean>(false)

    // Phones: the card takes most of the width and the neighbours peek in. Wider screens: a centred card with room either side
    const gap = isPhone ? 12 : 28
    const slideWidth = width ? (isPhone ? Math.round(width - 64) : Math.round(Math.min(width * 0.72, 860))) : 0
    const step = slideWidth + gap

    // Measure the width, and the height left for a card under the header and above the dots
    useLayoutEffect(() => {
        const outer = outerRef.current
        const viewport = viewportRef.current
        if (!outer || !viewport) return
        const measure = () => {
            setWidth(viewport.clientWidth)
            setRoom(Math.max(160, outer.clientHeight - (dotsRef.current?.offsetHeight ?? 0) - 14))
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(outer)
        return () => observer.disconnect()
    }, [])

    // As tall as the current card
    useLayoutEffect(() => {
        const slide = slideRefs.current[index]
        if (!slide) return
        const measure = () => setHeight(slide.offsetHeight)
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(slide)
        return () => observer.disconnect()
    }, [index, room, slideWidth])

    const go = useCallback((next: number) => {
        setIndex(Math.max(0, Math.min(n - 1, next)))
        setOffset(0)
    }, [n])

    const onPointerDown = (e: React.PointerEvent) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        gesture.current = {x: e.clientX, y: e.clientY, axis: null, samples: [{x: e.clientX, t: e.timeStamp}], id: e.pointerId}
        moved.current = false
    }

    const onPointerMove = (e: React.PointerEvent) => {
        const g = gesture.current
        if (!g || g.id !== e.pointerId) return
        const dx = e.clientX - g.x
        const dy = e.clientY - g.y
        if (!g.axis) {
            if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) return
            g.axis = Math.abs(dx) * 1.2 >= Math.abs(dy) ? 'x' : 'y'
            if (g.axis === 'y') { gesture.current = null; return }
            ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
            moved.current = true
            setDragging(true)
        }
        g.samples.push({x: e.clientX, t: e.timeStamp})
        if (g.samples.length > 6) g.samples.shift()
        // Past the first or last card it gives, like a rubber band
        const atEdge = (index === 0 && dx > 0) || (index === n - 1 && dx < 0)
        setOffset(atEdge ? dx * 0.3 : dx)
    }

    const onPointerEnd = (e: React.PointerEvent) => {
        const g = gesture.current
        gesture.current = null
        if (!g || g.axis !== 'x') return
        // Where the finger last was. A pointercancel (iPhone does this when it thinks a swipe might be a scroll)
        // carries no real position, so it must never be read as a long swipe one way
        const last = e.type === 'pointerup' ? {x: e.clientX, t: e.timeStamp} : g.samples[g.samples.length - 1]
        const dx = last.x - g.x
        // Speed over the last ~100 ms only, so a slow drag that ends with a still finger isn't counted as a flick
        const recent = g.samples.filter(s => last.t - s.t <= 100)
        const from = recent[0] ?? last
        const velocity = (last.x - from.x) / Math.max(16, last.t - from.t) // px per ms
        let next = index
        // The direction of the drag decides; a flick only counts when it goes the same way as the drag
        if (dx < 0 && (dx < -step * 0.18 || velocity < -0.3)) next = index + 1
        else if (dx > 0 && (dx > step * 0.18 || velocity > 0.3)) next = index - 1
        setDragging(false)
        go(next)
    }

    // A drag must not also click whatever it ended on
    const onClickCapture = (e: React.MouseEvent) => {
        if (moved.current) { e.preventDefault(); e.stopPropagation(); moved.current = false }
    }

    useEffect(() => { if (index > n - 1) go(n - 1) }, [n, index, go])

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1) }
    }

    const translate = width ? (width - slideWidth) / 2 - index * step + offset : 0
    // How far each card is from the centre, in cards, while dragging too (for the size and dimming of the neighbours)
    const position = (i: number) => i - index - offset / (step || 1)

    return (
        // The whole area takes swipes, also the empty space under a short card
        <Box
            ref={outerRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onClickCapture={onClickCapture}
            sx={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column', pt: {xs: 0.5, sm: 2}, touchAction: 'pan-y', overscrollBehaviorX: 'none', userSelect: dragging ? 'none' : 'auto', cursor: dragging ? 'grabbing' : 'grab' }}
        >
            <Box
                ref={viewportRef}
                role='region'
                aria-roledescription='carousel'
                aria-label={label}
                tabIndex={0}
                onKeyDown={onKeyDown}
                sx={{
                    position: 'relative',
                    flex: 'none',
                    // Full screen width, so the peeking cards are cut by the screen edges, not by the content column
                    mx: 'calc(50% - 50vw)',
                    overflow: 'hidden',
                    height: height ?? 'auto',
                    transition: dragging ? 'none' : 'height 0.35s cubic-bezier(.22,.9,.24,1)',
                    // Vertical swipes stay with the browser; sideways ones are ours, so the page never goes "back"
                    touchAction: 'pan-y',
                    outline: 'none',
                    '&:focus-visible': { boxShadow: 'inset 0 0 0 2px #60a5fa', borderRadius: 2 },
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: `${gap}px`,
                        transform: `translate3d(${translate}px, 0, 0)`,
                        transition: dragging ? 'none' : SETTLE,
                        willChange: 'transform',
                        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                    }}
                >
                    {slides.map((slide, i) => {
                        const pos = position(i)
                        const d = Math.min(1, Math.abs(pos))
                        const isCurrent = i === index
                        return (
                            <Box
                                key={i}
                                ref={(el: HTMLDivElement | null) => { slideRefs.current[i] = el }}
                                role='group'
                                aria-roledescription='slide'
                                aria-label={slideLabels?.[i] ?? `${i + 1} of ${n}`}
                                aria-hidden={!isCurrent}
                                // A tap on a peeking card brings it over (and never follows a link inside it)
                                onClickCapture={!isCurrent ? (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); go(i) } : undefined}
                                sx={{
                                    flex: `0 0 ${slideWidth}px`,
                                    minWidth: 0,
                                    '--carousel-room': `${room}px`,
                                    transform: `scale(${1 - d * 0.05})`,
                                    transformOrigin: pos < 0 ? 'top right' : pos > 0 ? 'top left' : 'top center',
                                    opacity: 1 - d * 0.55,
                                    transition: dragging ? 'none' : 'transform 0.5s cubic-bezier(.22,.9,.24,1), opacity 0.4s ease',
                                    cursor: isCurrent ? 'inherit' : 'pointer',
                                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                                }}
                            >
                                {slide}
                            </Box>
                        )
                    })}
                </Box>
            </Box>

            <Box ref={dotsRef} sx={{ display: 'flex', justifyContent: 'center', gap: 0.25, mt: 0.75, flexShrink: 0 }}>
                {slides.map((_, i) => (
                    <ButtonBase
                        key={i}
                        onClick={() => go(i)}
                        aria-label={`Show ${slideLabels?.[i] ?? `card ${i + 1}`}`}
                        aria-current={i === index ? 'true' : undefined}
                        sx={{
                            p: 1,
                            borderRadius: '50%',
                            '&::after': {
                                content: '""',
                                display: 'block',
                                height: 8,
                                width: i === index ? 22 : 8,
                                borderRadius: 999,
                                transition: 'all 0.3s ease',
                                bgcolor: i === index ? '#e5e7eb' : 'rgba(148,163,184,0.55)',
                            },
                            '&.Mui-focusVisible': { outline: '2px solid #60a5fa' },
                        }}
                    />
                ))}
            </Box>
        </Box>
    )
}
