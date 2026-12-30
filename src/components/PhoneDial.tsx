import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, ButtonBase, Typography } from '@mui/material'
import type { BubbleConfig } from '../types/bubble'

/**
 * Phones: the bubbles sit on a perfect circle that turns like a dial.
 * Drag it round with a finger, or tap a bubble to bring it to the top. The bubble at the top is the chosen one:
 * it grows, and the center shows its name. Tapping it (or the center) opens it.
 * While nobody touches it, it turns by itself one step at a time, so every name gets shown.
 * The dial is as large as the space allows, measured on every resize, so it fits any phone.
 */

const AUTO_STEP_MS = 2600
const IDLE_BEFORE_AUTO_MS = 7000
const TAP_SLOP_PX = 8

const mod = (a: number, n: number): number => ((a % n) + n) % n

const reducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const PhoneDial: React.FC<{bubbles: BubbleConfig[], startId?: string, label?: string}> = ({ bubbles, startId, label = 'Sections. Turn the dial or use the arrow keys, then open the one at the top' }) => {
    const n = bubbles.length
    const step = 360 / n
    const startIndex = Math.max(0, bubbles.findIndex(b => b.id === startId))

    const boxRef = useRef<HTMLDivElement>(null)
    const dialRef = useRef<HTMLDivElement>(null)
    const [size, setSize] = useState<number>(0)
    const [rotation, setRotation] = useState<number>(-startIndex * step)
    const [dragging, setDragging] = useState<boolean>(false)

    const lastTouch = useRef<number>(0)
    const drag = useRef<{startX: number, startY: number, lastAngle: number, moved: boolean, target: number | 'center' | null} | null>(null)

    const selected = mod(Math.round(-rotation / step), n)
    const current = bubbles[selected]

    // As large as the box allows: the smaller of its width and height
    useLayoutEffect(() => {
        const box = boxRef.current
        if (!box) return
        const measure = () => setSize(Math.floor(Math.min(box.clientWidth, box.clientHeight)))
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(box)
        return () => observer.disconnect()
    }, [])

    // Turn by itself while left alone
    useEffect(() => {
        if (reducedMotion()) return
        const timer = window.setInterval(() => {
            if (drag.current || Date.now() - lastTouch.current < IDLE_BEFORE_AUTO_MS) return
            setRotation(r => Math.round(r / step) * step - step)
        }, AUTO_STEP_MS)
        return () => window.clearInterval(timer)
    }, [step])

    // Bring bubble i to the top the short way round
    const bringToTop = useCallback((i: number) => {
        setRotation(r => {
            const base = -i * step
            return base + 360 * Math.round((r - base) / 360)
        })
    }, [step])

    const open = (b: BubbleConfig) => b.onClick?.()

    const angleAt = (x: number, y: number): number => {
        const rect = dialRef.current!.getBoundingClientRect()
        return Math.atan2(y - (rect.top + rect.height / 2), x - (rect.left + rect.width / 2)) * 180 / Math.PI
    }

    const onPointerDown = (e: React.PointerEvent) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        lastTouch.current = Date.now()
        const el = (e.target as HTMLElement).closest('[data-dial]') as HTMLElement | null
        const target = el ? (el.dataset.dial === 'center' ? 'center' : Number(el.dataset.dial)) : null
        drag.current = {startX: e.clientX, startY: e.clientY, lastAngle: angleAt(e.clientX, e.clientY), moved: false, target}
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }

    const onPointerMove = (e: React.PointerEvent) => {
        const d = drag.current
        if (!d) return
        if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > TAP_SLOP_PX) {
            d.moved = true
            setDragging(true)
        }
        if (!d.moved) return
        const angle = angleAt(e.clientX, e.clientY)
        let delta = angle - d.lastAngle
        if (delta > 180) delta -= 360
        if (delta < -180) delta += 360
        d.lastAngle = angle
        setRotation(r => r + delta)
    }

    const onPointerUp = () => {
        const d = drag.current
        drag.current = null
        lastTouch.current = Date.now()
        if (!d) return
        if (d.moved) {
            setDragging(false)
            setRotation(r => Math.round(r / step) * step)
            return
        }
        // A tap: the chosen bubble or the center opens; any other bubble turns to the top
        if (d.target === 'center') open(current)
        else if (typeof d.target === 'number') {
            if (d.target === selected) open(bubbles[d.target])
            else bringToTop(d.target)
        }
    }

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); lastTouch.current = Date.now(); bringToTop(mod(selected + 1, n)) }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); lastTouch.current = Date.now(); bringToTop(mod(selected - 1, n)) }
    }

    // Proportions of the dial, all from its size
    const bubble = size * 0.17
    const radius = size * 0.395
    const center = size * 0.4

    return (
        // Square by default (as wide as the screen), shrinking when the screen is short; the dial takes the smaller side
        <Box ref={boxRef} sx={{ flex: '0 1 auto', aspectRatio: '1', minHeight: 0, width: '100%', maxWidth: 440, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {size > 0 && (
                <Box
                    ref={dialRef}
                    role='group'
                    aria-roledescription='dial'
                    aria-label={label}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    onKeyDown={onKeyDown}
                    sx={{
                        position: 'relative',
                        width: size,
                        height: size,
                        flexShrink: 0,
                        // The dial owns every gesture on it, so the page never scrolls or goes "back" while turning
                        touchAction: 'none',
                        userSelect: 'none',
                        WebkitTapHighlightColor: 'transparent',
                    }}
                >
                    {/* Faint track the bubbles ride on */}
                    <Box aria-hidden sx={{ position: 'absolute', inset: size / 2 - radius, borderRadius: '50%', border: '1px dashed rgba(96,165,250,0.18)' }}/>

                    {/* The turning part */}
                    <Box
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            transform: `rotate(${rotation}deg)`,
                            transition: dragging ? 'none' : 'transform 0.7s cubic-bezier(.2,.8,.2,1)',
                            '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                        }}
                    >
                        {bubbles.map((b, i) => {
                            const a = (i * step - 90) * Math.PI / 180
                            const isOn = i === selected
                            return (
                                <Box
                                    key={b.id}
                                    sx={{
                                        position: 'absolute',
                                        left: size / 2 + radius * Math.cos(a) - bubble / 2,
                                        top: size / 2 + radius * Math.sin(a) - bubble / 2,
                                        width: bubble,
                                        height: bubble,
                                        // Counter-turn so every icon stays upright
                                        transform: `rotate(${-rotation}deg)`,
                                        transition: dragging ? 'none' : 'transform 0.7s cubic-bezier(.2,.8,.2,1)',
                                        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                                    }}
                                >
                                    <ButtonBase
                                        data-dial={i}
                                        aria-label={typeof b.label === 'string' ? (isOn ? `${b.label}, open` : b.label) : undefined}
                                        aria-current={isOn ? 'true' : undefined}
                                        disableRipple
                                        // Keyboard: Enter opens the chosen one, or brings this one to the top
                                        onClick={e => { if (e.detail === 0) { if (isOn) open(b); else bringToTop(i) } }}
                                        sx={{
                                            width: '100%',
                                            height: '100%',
                                            borderRadius: '50%',
                                            border: '1px solid',
                                            borderColor: isOn ? 'rgba(147,197,253,0.95)' : 'rgba(37,99,235,0.7)',
                                            background: isOn ? 'radial-gradient(circle at top, #1e3a8a, #020617 75%)' : 'radial-gradient(circle at top, #0b1226, #020617)',
                                            boxShadow: isOn ? '0 0 28px rgba(59,130,246,0.8)' : '0 0 12px rgba(15,23,42,0.9)',
                                            color: isOn ? '#fff' : '#cbd5e1',
                                            transform: `scale(${isOn ? 1.16 : 1})`,
                                            transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s, background 0.35s, color 0.35s',
                                            '& svg': { fontSize: `${Math.round(bubble * 0.42)}px !important` },
                                            '&.Mui-focusVisible': { outline: '2px solid #93c5fd', outlineOffset: 3 },
                                        }}
                                    >
                                        {b.icon}
                                    </ButtonBase>
                                </Box>
                            )
                        })}
                    </Box>

                    {/* Center: the name of the bubble at the top, and a way to open it */}
                    <ButtonBase
                        data-dial='center'
                        aria-label={typeof current.label === 'string' ? (current.onClick ? `Open ${current.label}` : current.label) : undefined}
                        disableRipple
                        onClick={e => { if (e.detail === 0) open(current) }}
                        sx={{
                            position: 'absolute',
                            left: (size - center) / 2,
                            top: (size - center) / 2,
                            width: center,
                            height: center,
                            borderRadius: '50%',
                            border: '1px solid rgba(96,165,250,0.9)',
                            boxShadow: '0 0 50px rgba(59,130,246,0.5), inset 0 0 30px rgba(37,99,235,0.25)',
                            background: 'radial-gradient(circle at top, #111827, #020617)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: `${Math.round(center * 0.03)}px`,
                            '&.Mui-focusVisible': { outline: '2px solid #93c5fd', outlineOffset: 3 },
                        }}
                    >
                        <Box
                            key={current.id}
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: `${Math.round(center * 0.03)}px`,
                                animation: 'dialName 0.35s ease',
                                '@keyframes dialName': { from: { opacity: 0, transform: 'translateY(6px)' }, to: { opacity: 1, transform: 'none' } },
                                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                                color: '#93c5fd',
                                '& svg': { fontSize: `${Math.round(center * 0.22)}px !important` },
                            }}
                        >
                            {current.icon}
                            <Typography sx={{ color: '#f1f5f9', fontWeight: 600, fontSize: Math.max(14, Math.round(center * 0.12)), lineHeight: 1.15, textAlign: 'center', px: 1 }}>
                                {current.label}
                            </Typography>
                            {current.onClick && (
                                <Typography sx={{ color: '#8b95a3', fontSize: Math.max(11, Math.round(center * 0.075)), lineHeight: 1 }}>
                                    Tap to open
                                </Typography>
                            )}
                        </Box>
                    </ButtonBase>
                </Box>
            )}
        </Box>
    )
}
