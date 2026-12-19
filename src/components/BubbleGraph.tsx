import React, {useState} from 'react'
import { Box, ButtonBase, Typography, Avatar } from '@mui/material'
import { BubbleConfig, BubbleGraphProps } from '../types/bubble'
import { BUBBLE_RADIUS } from '../constants/bubbles'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'
import { CENTER_ICON_STYLE } from '../constants/style'
import { BubblePreview } from './BubblePreview'


export const BubbleGraph: React.FC<BubbleGraphProps> = ({bubbles, toChangeCenterIcon, initialCenterIcon}) => {
    const [centerIcon, setCenterIcon] = useState<React.ReactNode | null>(initialCenterIcon ?? null)
    const [hoveredId, setHoveredId] = useState<string | null>(null)
    const [tappedId, setTappedId] = useState<string | null>(null)
    const [mountedPreviewIds, setMountedPreviewIds] = useState<string[]>([])

    const canHover = (): boolean => window.matchMedia('(hover: hover)').matches

    const handleBubbleEnter = (bubble: BubbleConfig): void => {
        if (!canHover()) return
        setHoveredId(bubble.id)
        if (bubble.preview && !mountedPreviewIds.includes(bubble.id)) setMountedPreviewIds([...mountedPreviewIds, bubble.id])
    }

    const handleBubbleClick = (bubble: BubbleConfig): void => {
        if (toChangeCenterIcon) setCenterIcon(bubble.icon)
        // On touch screens there is no hover, so a tap shows the bubble's name in the center
        if (!canHover()) setTappedId(bubble.id)
        if (bubble.onClick) bubble.onClick()
    }

    // The center circle shows the name of the hovered (or tapped) bubble, instead of a tooltip that other bubbles could cover
    const labelled: BubbleConfig | undefined = bubbles.find(b => b.id === (hoveredId ?? tappedId))

    return (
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
                        onMouseLeave={(): void => setHoveredId(null)}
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
                    </Box>
                )
            })}

            {bubbles
                .filter((bubble: BubbleConfig) => bubble.preview && mountedPreviewIds.includes(bubble.id))
                .map((bubble: BubbleConfig) => (
                    <BubblePreview key={bubble.id} preview={bubble.preview!} visible={hoveredId === bubble.id}/>
                ))}
        </Box>
    )
}
