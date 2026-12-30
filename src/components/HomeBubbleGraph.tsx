import React from 'react'
import { Box, Button, Link, Typography, useMediaQuery } from '@mui/material'
import { PHONE_QUERY } from '../views/ProjectsView'
import { PhoneDial } from './PhoneDial'
import DescriptionIcon from '@mui/icons-material/Description'
import WorkOutlineIcon from './icons/WorkOutlineIcon'
import SchoolIcon from '@mui/icons-material/School'
import InterestsIcon from '@mui/icons-material/Interests'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import GitHubIcon from '@mui/icons-material/GitHub'
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial'
import HandymanIcon from '@mui/icons-material/Handyman'
import ExtensionIcon from '@mui/icons-material/Extension'

import { downloadCv, openExternal } from '../utils/external'
import { BubbleGraph } from './BubbleGraph'
import FitToBox from './FitToBox'
import { BubbleConfig, HomeBubbleGraphProps } from '../types/bubble'
import { CV_FILE_PATH, GITHUB_PROFILE, LINKEDIN_PROFILE } from '../constants/links'
import { FONT_MONO, ICON_STYLE } from '../constants/style'


export const HomeBubbleGraph: React.FC<HomeBubbleGraphProps> = ({ onChangeView }) => {
    const isPhone = useMediaQuery(PHONE_QUERY, {noSsr: true})
    const bubbles: BubbleConfig[] = [
    {
      id: 'cv',
      label: 'CV',
      icon: <DescriptionIcon sx={ICON_STYLE} />,
      onClick: () => downloadCv(CV_FILE_PATH)
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      icon: <LinkedInIcon sx={ICON_STYLE} />,
      onClick: () => openExternal(LINKEDIN_PROFILE)
    },
    {
      id: 'github',
      label: 'GitHub',
      icon: <GitHubIcon sx={ICON_STYLE} />,
      onClick: () => openExternal(GITHUB_PROFILE)
    },
    {
      id: 'interests',
      label: 'Interests',
      icon: <InterestsIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('interests')
    },
    {
      id: 'skills',
      label: 'Toolbox',
      icon: <HandymanIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('skills'),
    },
    {
      id: 'education',
      label: 'Education',
      icon: <SchoolIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('education'),
    },
    {
      id: 'activities',
      label: 'Activities',
      icon: <AutoAwesomeIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('activities')
    },
    {
      id: 'experience',
      label: 'Experience',
      icon: <WorkOutlineIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('experience'),
    },
    {
      id: 'projects',
      label: 'Projects',
      icon: <FolderSpecialIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('projects'),
    },
    {
      id: 'claude-skills',
      label: 'Claude Skills',
      icon: <ExtensionIcon sx={ICON_STYLE} />,
      onClick: () => onChangeView('claude-skills'),
    }
  ]

  return (
    // One screen, no scrolling: the ring takes whatever height is left and scales to fit it.
    // On wide screens the name sits to the left of the ring, so the ring gets the full height
    // Phones: the block sits a little above the middle (1 part space above, 2 below), close to the top like an app screen
    <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: {xs: 'column', md: 'row'}, alignItems: 'center', justifyContent: {xs: 'flex-start', md: 'center'}, gap: {xs: 3.5, sm: 4, md: 8},
      '&::before, &::after': { content: '""', display: {xs: 'block', md: 'none'}, flexShrink: 1, minHeight: 0 },
      '&::before': { flexGrow: 1, mb: {xs: -3.5, sm: -4} },
      '&::after': { flexGrow: 2, mt: {xs: -3.5, sm: -4} },
    }}>
      <Box sx={{ textAlign: {xs: 'center', md: 'left'}, flexShrink: 0, pt: {xs: 0.5, md: 0} }}>
        <Typography component='h1' sx={{ fontSize: {xs: 28, sm: 34, md: 44}, fontWeight: 600, letterSpacing: '-0.01em', color: '#e5e7eb', lineHeight: 1.15 }}>
          Tomer Chermesh
        </Typography>
        <Typography sx={{ fontFamily: FONT_MONO, fontSize: {xs: 14, sm: 15}, color: '#9ca3af', mt: 0.75 }}>
          Full-Stack Developer{' '}
          <Link
            component='button'
            onClick={() => onChangeView('experience')}
            underline='hover'
            aria-label='Full-Stack Developer at Epilog: see my experience'
            sx={{ font: 'inherit', color: '#93c5fd', verticalAlign: 'baseline' }}
          >
            @ Epilog
          </Link>
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: {xs: 'center', md: 'flex-start'}, mt: {xs: 2, sm: 3}, flexWrap: 'wrap' }}>
          <Button variant='contained' onClick={() => onChangeView('projects')} sx={{ textTransform: 'none', borderRadius: 2, fontSize: 15, px: 2.5, color: '#fff', bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}>
            See my projects
          </Button>
          <Button variant='outlined' onClick={() => downloadCv(CV_FILE_PATH)} sx={{ textTransform: 'none', borderRadius: 2, fontSize: 15, px: 2.5, color: '#e5e7eb', borderColor: 'rgba(148,163,184,0.6)' }}>
            Download CV
          </Button>
        </Box>
      </Box>
      {isPhone ? <PhoneDial bubbles={bubbles} startId='projects'/> : (
      <Box sx={{ flex: {xs: '0 1 auto', md: '0 1 600px'}, alignSelf: 'stretch', minHeight: 0, minWidth: 0, display: 'flex' }}>
        <FitToBox>
          {/* Room under the ring for the bottom bubble's name */}
          <Box sx={{ pt: {xs: '18px', md: 0}, pb: '28px', px: {xs: '8px', sm: 0} }}>
            <BubbleGraph bubbles={bubbles} toChangeCenterIcon={true} showLabels/>
          </Box>
        </FitToBox>
      </Box>
      )}
    </Box>
  )
}
