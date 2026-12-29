import React, {useEffect, useState} from 'react'
import { Box, ButtonBase, Typography, Avatar } from '@mui/material'
import { BubbleConfig, BubbleGraphProps } from '../types/bubble'
import { BUBBLE_RADIUS } from '../constants/bubbles'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { CENTER_ICON_STYLE } from '../constants/style'
import { BubblePreview } from './BubblePreview'


export const BubbleGraph: React.FC<BubbleGraphProps> = ({bubbles, toChangeCenterIcon, initialCenterIcon, touchHint, showLabels}) => {
    const [centerIcon, setCenterIcon] = useState<React.ReactNode | null>(initialCenterIcon ?? null)
    const [hoveredId, setHoveredId] = useState<string | null>(null)
    // Touch screens only: the bubble picked by a first tap. It shows its name (and preview) the way hover does on desktop
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [mountedPreviewIds, setMountedPreviewIds] = useState<string[]>([])

    const canHover = (): boolean => window.matchMedia('(hover: hover)').matches

    const mountPreview = (bubble: BubbleConfig): void => {
        if (bubble.preview && !mountedPreviewIds.includes(bubble.id)) setMountedPreviewIds(ids => [...ids, bubble.id])
    }

    const handleBubbleEnter = (bubble: BubbleConfig): void => {
        if (!canHover()) return
        setHoveredId(bubble.id)
        mountPreview(bubble)
    }

    // Desktop: hover shows the name, click opens.
    // Touch: the first tap shows the name (and preview), a second tap on the same bubble opens it
    const handleBubbleClick = (bubble: BubbleConfig): void => {
        if (!showLabels && !canHover() && selectedId !== bubble.id) {
            setSelectedId(bubble.id)
            mountPreview(bubble)
            return
        }
        if (toChangeCenterIcon) setCenterIcon(bubble.icon)
        if (bubble.onClick) bubble.onClick()
    }

    // A tap anywhere outside the bubbles clears the selection
    useEffect(() => {
        if (selectedId === null) return
        const clearOnOutsideTap = (event: MouseEvent): void => {
            if (!(event.target as Element).closest('.orbit-bubble-wrapper')) setSelectedId(null)
        }
        document.addEventListener('click', clearOnOutsideTap)
        return () => document.removeEventListener('click', clearOnOutsideTap)
    }, [selectedId])

    const activeId: string | null = hoveredId ?? selectedId
    // The center circle shows the name of the hovered (or selected) bubble, instead of a tooltip that other bubbles could cover
    const labelled: BubbleConfig | undefined = bubbles.find(b => b.id === activeId)
    const showTapAgain: boolean = labelled !== undefined && labelled.id === selectedId && Boolean(labelled.onClick)

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box className={`bubble-graph${showLabels ? ' has-labels' : ''}`}>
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
                                        {!showTapAgain && <Box className='center-label-icon'>{labelled.icon}</Box>}
                                        <Typography className='center-label-text'>{labelled.label}</Typography>
                                        {showTapAgain && <Typography className='center-label-hint'>Tap again to open</Typography>}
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
                        // Phones send a fake mouseleave after a touch, so only real hover clears it
                        onMouseLeave={(): void => { if (canHover()) setHoveredId(null) }}
                    >
                        <ButtonBase
                            className={`orbit-bubble${selectedId === bubble.id ? ' is-selected' : ''}`}
                            onClick={(): void => handleBubbleClick(bubble)}
                            aria-label={typeof bubble.label === 'string' ? bubble.label : undefined}
                            disableRipple
                        >
                            <Box className='orbit-inner'>
                                <Box className='orbit-icon'>{bubble.icon}</Box>
                            </Box>
                        </ButtonBase>
                        {showLabels && <Typography className='orbit-label' aria-hidden='true'>{bubble.label}</Typography>}
                    </Box>
                )
            })}

            {bubbles
                .filter((bubble: BubbleConfig) => bubble.preview && mountedPreviewIds.includes(bubble.id))
                .map((bubble: BubbleConfig) => (
                    <BubblePreview key={bubble.id} preview={bubble.preview!} visible={activeId === bubble.id}/>
                ))}
        </Box>
        {touchHint && <Typography className='touch-hint'>{touchHint}</Typography>}
        </Box>
    )
}
