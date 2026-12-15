import React from 'react'
import { Box, Typography } from '@mui/material'
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined'
import { BUY_ME_A_COFFEE } from '../constants/links'

// Below this width there isn't enough margin to the right of the container to expand rightwards
const EXPAND_RIGHT_MEDIA = '@media (min-width: 1420px)'

export const BuyMeCoffeeButton: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: -40,
        right: {xs: 20, sm: 32},
        zIndex: 10,
        width: 28,
        height: 26,
      }}
    >
      <Box
        component='a'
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
          height: 26,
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
          '&:hover, &:focus-visible': {
            maxWidth: 180,
            color: '#e5e7eb',
            borderColor: 'rgba(148,163,184,0.6)',
            '& .bmc-label': {opacity: 1, transitionDelay: '0.1s'},
          },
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
