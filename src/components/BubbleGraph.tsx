import React, {useEffect, useRef, useState} from 'react'
import { Box, ButtonBase, Typography, Avatar } from '@mui/material'
import { BubbleConfig, BubbleGraphProps } from '../types/bubble'
import { BUBBLE_RADIUS } from '../constants/bubbles'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { CENTER_ICON_STYLE } from '../constants/style'
import { BubblePreview } from './BubblePreview'


// How long a finger has to stay on a bubble before its preview opens (touch screens only)
const LONG_PRESS_MS: number = 450
// A finger that moves more than this is scrolling, not pressing
const LONG_PRESS_MOVE_TOLERANCE_PX: number = 10

export const BubbleGraph: React.FC<BubbleGraphProps> = ({bubbles, toChangeCenterIcon, initialCenterIcon, touchHint}) => {
    const [centerIcon, setCenterIcon] = useState<React.ReactNode | null>(initialCenterIcon ?? null)
    const [hoveredId, setHoveredId] = useState<string | null>(null)
    const [tappedId, setTappedId] = useState<string | null>(null)
    const [mountedPreviewIds, setMountedPreviewIds] = useState<string[]>([])

    const longPressTimer = useRef<number | null>(null)
    const pressStart = useRef<{x: number, y: number} | null>(null)
    // Set when a long press opened a preview, so the click that follows the finger lifting doesn't open the link
    const suppressNextClick = useRef<boolean>(false)

    const canHover = (): boolean => window.matchMedia('(hover: hover)').matches

    const mountPreview = (bubble: BubbleConfig): void => {
        if (bubble.preview && !mountedPreviewIds.includes(bubble.id)) setMountedPreviewIds(ids => [...ids, bubble.id])
    }

    const cancelLongPress = (): void => {
        if (longPressTimer.current !== null) window.clearTimeout(longPressTimer.current)
        longPressTimer.current = null
        pressStart.current = null
    }

    // Touch screens have no hover, so press and hold on a bubble with a preview opens it.
    // It stays open after the finger lifts, until the next touch anywhere on the page
    const handleTouchStart = (bubble: BubbleConfig, event: React.TouchEvent): void => {
        if (!bubble.preview) return
        const touch = event.touches[0]
        pressStart.current = {x: touch.clientX, y: touch.clientY}
        mountPreview(bubble)
        longPressTimer.current = window.setTimeout(() => {
            suppressNextClick.current = true
            setHoveredId(bubble.id)
            longPressTimer.current = null
        }, LONG_PRESS_MS)
    }

    const handleTouchMove = (event: React.TouchEvent): void => {
        if (!pressStart.current) return
        const touch = event.touches[0]
        const moved: number = Math.hypot(touch.clientX - pressStart.current.x, touch.clientY - pressStart.current.y)
        if (moved > LONG_PRESS_MOVE_TOLERANCE_PX) cancelLongPress()
    }

    // Close a preview opened by long press on the next touch, wherever it lands
    useEffect(() => {
        if (hoveredId === null || canHover()) return
        const close = (): void => setHoveredId(null)
        const id: number = window.setTimeout(() => document.addEventListener('touchstart', close, {once: true}), 0)
        return () => {
            window.clearTimeout(id)
            document.removeEventListener('touchstart', close)
        }
    }, [hoveredId])

    useEffect(() => cancelLongPress, [])

    const handleBubbleEnter = (bubble: BubbleConfig): void => {
        if (!canHover()) return
        setHoveredId(bubble.id)
        mountPreview(bubble)
    }

    const handleBubbleClick = (bubble: BubbleConfig): void => {
        if (suppressNextClick.current) {
            suppressNextClick.current = false
            return
        }
        if (toChangeCenterIcon) setCenterIcon(bubble.icon)
        // On touch screens there is no hover, so a tap shows the bubble's name in the center
        if (!canHover()) setTappedId(bubble.id)
        if (bubble.onClick) bubble.onClick()
    }

    // The center circle shows the name of the hovered (or tapped) bubble, instead of a tooltip that other bubbles could cover
    const labelled: BubbleConfig | undefined = bubbles.find(b => b.id === (hoveredId ?? tappedId))

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box className='bubble-graph'>
            <Box className='center-wrapper'>
                <Box className='center-circle'>
                    <Box className='center-ring'>
                        <Avatar
                            sx={{
                                width: {xs: 90, sm: 120},
                                height: {xs: 90, sm: 120},
                                fontSize: {xs: 24, sm: 32},
                                bgcolor: 'rgba(15,23,42,0.95)',
                                color: '#e5e7eb',
                                position: 'relative',
                            }}
                        >
                            <Box className={`center-content${labelled ? ' is-hidden' : ''}`}>
                                {centerIcon ?? (<AccountCircleIcon sx={CENTER_ICON_STYLE} />)}
                            </Box>
                            <Box className={`center-content center-label${labelled ? '' : ' is-hidden'}`} aria-live='polite'>
                                {labelled && (
                                    <>
                                        <Box className='center-label-icon'>{labelled.icon}</Box>
                                        <Typography className='center-label-text'>{labelled.label}</Typography>
                                    </>
                                )}
                            </Box>
                        </Avatar>
                    </Box>
                </Box>
            </Box>

            {bubbles.map((bubble: BubbleConfig, index: number) => {
                const angle: number = (2 * Math.PI * index) / bubbles.length - Math.PI / 2
                const left: number = 50 + BUBBLE_RADIUS * Math.cos(angle)
                const top: number = 50 + BUBBLE_RADIUS * Math.sin(angle)

                return (
                    <Box
                        key={bubble.id}
                        className='orbit-bubble-wrapper'
                        style={{left: `${left}%`, top: `${top}%`}}
                        onMouseEnter={(): void => handleBubbleEnter(bubble)}
                        // Phones send a fake mouseleave after a touch, which would close a preview opened by long press
                        onMouseLeave={(): void => { if (canHover()) setHoveredId(null) }}
                        onTouchStart={(event): void => handleTouchStart(bubble, event)}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={cancelLongPress}
                        onTouchCancel={cancelLongPress}
                        // Stop the phone's own long-press menu (save image, copy link) from opening over the preview
                        onContextMenu={(event): void => { if (bubble.preview) event.preventDefault() }}
                    >
                        <ButtonBase
                            className='orbit-bubble'
                            onClick={(): void => handleBubbleClick(bubble)}
                            aria-label={typeof bubble.label === 'string' ? bubble.label : undefined}
                            disableRipple
                        >
                            <Box className='orbit-inner'>
                                <Box className='orbit-icon'>{bubble.icon}</Box>
                            </Box>
                        </ButtonBase>
                        {/* Touch screens have no hover, so each bubble shows its name underneath (hidden by CSS where hover works) */}
                        <Typography component='span' aria-hidden className='orbit-label'>
                            {bubble.shortLabel ?? bubble.label}
                        </Typography>
                    </Box>
                )
            })}

            {bubbles
                .filter((bubble: BubbleConfig) => bubble.preview && mountedPreviewIds.includes(bubble.id))
                .map((bubble: BubbleConfig) => (
                    <BubblePreview key={bubble.id} preview={bubble.preview!} visible={hoveredId === bubble.id}/>
                ))}
        </Box>
        {touchHint && <Typography className='touch-hint'>{touchHint}</Typography>}
        </Box>
    )
}
