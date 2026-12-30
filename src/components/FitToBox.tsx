import React, { useLayoutEffect, useRef, useState } from 'react'
import { Box } from '@mui/material'

/**
 * Fills the space its parent gives it and scales its child down (never up) so the child always fits whole.
 * Used to keep the home screen on one screen without scrolling, on any window or phone height.
 */
const FitToBox: React.FC<{children: React.ReactNode}> = ({ children }) => {
    const outerRef = useRef<HTMLDivElement>(null)
    const innerRef = useRef<HTMLDivElement>(null)
    const [fit, setFit] = useState<{scale: number, width: number, height: number}>({scale: 1, width: 0, height: 0})

    useLayoutEffect(() => {
        const outer = outerRef.current
        const inner = innerRef.current
        if (!outer || !inner) return
        const measure = () => {
            const width = inner.offsetWidth
            const height = inner.offsetHeight
            if (!width || !height) return
            const scale = Math.min(1, outer.clientWidth / width, outer.clientHeight / height)
            setFit(prev => (prev.scale === scale && prev.width === width && prev.height === height) ? prev : {scale, width, height})
        }
        measure()
        const observer = new ResizeObserver(measure)
        observer.observe(outer)
        observer.observe(inner)
        return () => observer.disconnect()
    }, [])

    return (
        <Box ref={outerRef} sx={{ flex: '1 1 auto', minHeight: 0, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* The placeholder takes the scaled size, so the layout around it stays exact */}
            <Box sx={{ width: fit.width * fit.scale || 'auto', height: fit.height * fit.scale || 'auto', flexShrink: 0 }}>
                <Box ref={innerRef} sx={{ width: 'max-content', transform: `scale(${fit.scale})`, transformOrigin: 'top left' }}>
                    {children}
                </Box>
            </Box>
        </Box>
    )
}

export default FitToBox
