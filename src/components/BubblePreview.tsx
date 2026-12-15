import React, { useState } from 'react'
import { Box, Typography } from '@mui/material'
import type { BubblePreview as BubblePreviewConfig } from '../types/bubble'

const PREVIEW_WIDTH: number = 240
const PREVIEW_BODY_HEIGHT: number = 128
const SITE_WIDTH: number = 1280
const SCALE: number = PREVIEW_WIDTH / SITE_WIDTH

type Props = {
  preview: BubblePreviewConfig
  visible: boolean
}

export const BubblePreview: React.FC<Props> = ({ preview, visible }) => {
  const [loaded, setLoaded] = useState<boolean>(false)
  const host: string = preview.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        width: PREVIEW_WIDTH,
        zIndex: 3,
        pointerEvents: 'none',
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: '#020617',
        border: '1px solid rgba(148,163,184,0.5)',
        boxShadow: '0 18px 50px rgba(15,23,42,0.9), 0 0 30px rgba(59,130,246,0.35)',
        opacity: visible ? 1 : 0,
        transform: `translate(-50%, -50%) scale(${visible ? 1 : 0.92})`,
        transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
        '@media (max-width: 600px)': {
          transform: `translate(-50%, -50%) scale(${visible ? 0.75 : 0.69})`,
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          px: 1,
          height: 22,
          borderBottom: '1px solid rgba(30,64,175,0.5)',
          '& .dot': { width: 6, height: 6 },
        }}
      >
        <Box className='dot red'/>
        <Box className='dot yellow'/>
        <Box className='dot green'/>
        <Typography noWrap sx={{ ml: 0.5, fontSize: 9, color: '#9ca3af' }}>{host}</Typography>
      </Box>

      <Box
        sx={{
          position: 'relative',
          height: PREVIEW_BODY_HEIGHT,
          overflow: 'hidden',
          background: 'linear-gradient(110deg, #0f172a 30%, #1e293b 50%, #0f172a 70%)',
          backgroundSize: '200% 100%',
          animation: loaded ? 'none' : 'bubble-preview-shimmer 1.4s linear infinite',
          '@keyframes bubble-preview-shimmer': {
            from: { backgroundPosition: '100% 0' },
            to: { backgroundPosition: '-100% 0' },
          },
        }}
      >
        {preview.image ? (
          <Box
            component='img'
            src={preview.image}
            alt=''
            onLoad={() => setLoaded(true)}
            sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: loaded ? 1 : 0, transition: 'opacity 0.3s' }}
          />
        ) : (
          <Box
            component='iframe'
            src={preview.url}
            title={`${host} preview`}
            tabIndex={-1}
            sandbox='allow-scripts allow-same-origin'
            onLoad={() => setLoaded(true)}
            sx={{
              width: SITE_WIDTH,
              height: PREVIEW_BODY_HEIGHT / SCALE,
              border: 0,
              transform: `scale(${SCALE})`,
              transformOrigin: 'top left',
              opacity: loaded ? 1 : 0,
              transition: 'opacity 0.3s',
            }}
          />
        )}
      </Box>
    </Box>
  )
}
