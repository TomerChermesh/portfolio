import React, { useEffect, useRef, useState } from 'react'
import { Box, Typography } from '@mui/material'
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined'
import { BUY_ME_A_COFFEE } from '../constants/links'

// Below this width there isn't enough margin to the right of the container to expand rightwards
const EXPAND_RIGHT_MEDIA = '@media (min-width: 1420px)'

const EXPANDED_STYLE = {
  maxWidth: 180,
  color: '#e5e7eb',
  borderColor: 'rgba(148,163,184,0.6)',
  '& .bmc-label': {opacity: 1, transitionDelay: '0.1s'},
}

export const BuyMeCoffeeButton: React.FC = () => {
  // Touch screens have no hover: the first tap opens the button, a second tap follows the link
  const [open, setOpen] = useState<boolean>(false)
  const ref = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent): void => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    if (window.matchMedia('(hover: hover)').matches || open) return
    event.preventDefault()
    setOpen(true)
  }

  return (
    <Box
      sx={{
        position: 'absolute',
        // Centered in the header bar, below the iPhone status bar when there is one
        top: 'calc(50% + env(safe-area-inset-top) / 2)',
        transform: 'translateY(-50%)',
        right: {xs: 16, sm: 24},
        zIndex: 10,
        width: 28,
        height: 28,
      }}
    >
      <Box
        component='a'
        ref={ref}
        onClick={handleClick}
        className={open ? 'is-open' : undefined}
        href={BUY_ME_A_COFFEE}
        target='_blank'
        rel='noreferrer'
        aria-label='Buy me a coffee'
        sx={{
          position: 'absolute',
          top: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'row-reverse',
          alignItems: 'center',
          boxSizing: 'border-box',
          height: 28,
          maxWidth: 28,
          overflow: 'hidden',
          borderRadius: 999,
          color: 'rgba(229,231,235,0.8)',
          bgcolor: 'rgba(15,23,42,0.9)',
          border: '1px solid rgba(148,163,184,0.4)',
          backdropFilter: 'blur(8px)',
          textDecoration: 'none',
          whiteSpace: 'nowrap',
          transition: 'max-width 0.35s ease, color 0.25s ease, border-color 0.25s ease',
          [EXPAND_RIGHT_MEDIA]: {
            right: 'auto',
            left: 0,
            flexDirection: 'row',
          },
          '& .bmc-label': {
            opacity: 0,
            transition: 'opacity 0.2s ease',
          },
          '@media (hover: hover)': {
            '&:hover': EXPANDED_STYLE,
          },
          '&:focus-visible, &.is-open': EXPANDED_STYLE,
        }}
      >
        <Box sx={{ width: 26, flexShrink: 0, display: 'flex', justifyContent: 'center' }}>
          <LocalCafeOutlinedIcon sx={{ fontSize: 15 }}/>
        </Box>
        <Typography className='bmc-label' variant='caption' sx={{ px: 1.25, letterSpacing: 0.3 }}>
          Buy me a coffee
        </Typography>
      </Box>
    </Box>
  )
}
