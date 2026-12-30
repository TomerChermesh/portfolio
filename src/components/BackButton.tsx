import React from 'react'
import { ButtonBase, Typography } from '@mui/material'
import { FONT_MONO } from '../constants/style'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'

type Props = {
  onClick: () => void
}

export const BackButton: React.FC<Props> = ({ onClick }) => {
  return (
    <ButtonBase
      onClick={onClick}
      aria-label='Back to home'
      sx={{
        position: 'absolute',
        // Centered in the header bar, below the iPhone status bar when there is one
        top: 'calc(50% + env(safe-area-inset-top) / 2)',
        transform: 'translateY(-50%)',
        left: {xs: 16, sm: 24},
        zIndex: 10,
        gap: 0.75,
        height: 28,
        px: 1.5,
        color: '#e5e7eb',
        bgcolor: 'rgba(15,23,42,0.9)',
        borderRadius: 999,
        border: '1px solid rgba(148,163,184,0.6)',
        transition: 'border-color 0.2s ease',
        '&:hover': {borderColor: 'rgba(229,231,235,0.9)'},
        '&.Mui-focusVisible': {outline: '2px solid #60a5fa', outlineOffset: 2},
      }}
    >
      <ArrowBackIosNewIcon sx={{ fontSize: 12 }} />
      <Typography variant='caption' sx={{ fontSize: 13, fontFamily: FONT_MONO }}>Back</Typography>
    </ButtonBase>
  )
}
