import React, { useState } from 'react'
import { Box, Container, Link, Typography } from '@mui/material'
import { FONT_MONO } from '../constants/style'
import { FeedbackDialog } from './FeedbackDialog'
import { CV_FILE_PATH, GITHUB_PROFILE, LINKEDIN_PROFILE } from '../constants/links'

// Muted but still readable on the dark background (WCAG AA contrast)
const MUTED = '#8b95a3'

const FOOTER_LINKS: {label: string, href: string}[] = [
  {label: 'LinkedIn', href: LINKEDIN_PROFILE},
  {label: 'GitHub', href: GITHUB_PROFILE},
  {label: 'CV', href: CV_FILE_PATH},
]

const LINK_SX = {
  fontSize: 12,
  color: MUTED,
  fontFamily: FONT_MONO,
  transition: 'color 0.2s ease',
  '&:hover, &:focus-visible': {color: '#e5e7eb'},
}

const Footer: React.FC = () => {
  const [feedbackOpen, setFeedbackOpen] = useState<boolean>(false)
  return (
    // Clear of the iPhone home indicator when the site runs from the home screen
    <Box component='footer' sx={{ mt: 'auto', pt: {xs: 1.5, sm: 3}, pb: {xs: 'calc(14px + env(safe-area-inset-bottom))', sm: 'calc(24px + env(safe-area-inset-bottom))'}, flexShrink: 0 }}>
      <Container
        maxWidth='lg'
        sx={{
          px: {xs: 2, sm: 3},
          display: 'flex',
          // One line on phones too, so one-screen pages keep their height for content
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: {xs: 1, sm: 2},
        }}
      >
        {/* One line on phones: the year and build date only show from sm up */}
        <Typography sx={{ fontSize: 12, color: MUTED, fontFamily: FONT_MONO, whiteSpace: 'nowrap' }}>
          ©<Box component='span' sx={{ display: {xs: 'none', sm: 'inline'} }}> {new Date().getFullYear()}</Box> Tomer Chermesh<Box component='span' sx={{ display: {xs: 'none', sm: 'inline'} }}> · Updated {__BUILD_DATE__}</Box>
        </Typography>
        <Box component='nav' aria-label='Profiles' sx={{ display: 'flex', gap: {xs: 1.75, sm: 2.5} }}>
          {FOOTER_LINKS.map(link => (
            <Link
              key={link.label}
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              underline='none'
              sx={LINK_SX}
            >
              {link.label}
            </Link>
          ))}
          <Link component='button' type='button' underline='none' onClick={() => setFeedbackOpen(true)} sx={{...LINK_SX, border: 0, bgcolor: 'transparent', p: 0, cursor: 'pointer'}}>
            Feedback
          </Link>
        </Box>
        <FeedbackDialog open={feedbackOpen} onClose={() => setFeedbackOpen(false)}/>
      </Container>
    </Box>
  )
}

export default Footer
