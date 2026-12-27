import React from 'react'
import { Box } from '@mui/material'
import FPL_PROJECT_IMG from '../assets/images/fpl_chermesh_logo.svg'
import STADIUMAP_PROJECT_IMG from '../assets/images/stadiumap_logo.svg'
import TIC_TAC_TOE_LOGO from '../assets/images/tictactoe_logo.svg'
import CENTRIQ_LOGO from '../assets/images/centriq_logo.svg'
import BALLOAN_LOGO from '../assets/images/balloan_logo.svg'
import CLAUDE_SKILLS_LOGO from '../assets/images/claude_skills_logo.svg'
import WEIRWOOD_LOGO from '../assets/images/weirwood_logo.webp'
import ONION_LOGO from '../assets/images/onion_logo.svg'
import STADIUMAP_PREVIEW from '../assets/images/previews/stadiumap_preview.webp'
import BALLOAN_PREVIEW from '../assets/images/previews/balloan_preview.webp'
import WEIRWOOD_PREVIEW from '../assets/images/previews/weirwood_preview.webp'
import ONION_PREVIEW from '../assets/images/previews/onion_preview.webp'

import { openExternal } from '../utils/external'
import { BubbleGraph } from './BubbleGraph'
import { BubbleConfig } from '../types/bubble'
import { PROJECT_BALLOAN, PROJECT_CENTRIQ, PROJECT_CLAUDE_SKILLS, PROJECT_FPL_MLI, PROJECT_ONION, PROJECT_STADIUMAP, PROJECT_TICTACTOE, PROJECT_WEIRWOOD } from '../constants/links'
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial'
import { CENTER_ICON_STYLE } from '../constants/style'

const LOGO_BASE_SIZE = {xs: 30, sm: 40}

const githubPreviewImage = (repoUrl: string): string =>
  `https://opengraph.githubassets.com/1/${repoUrl.replace('https://github.com/', '').replace(/\/$/, '')}`

// Logo SVGs are cropped to a square viewBox around their content. `fill` is the share of that
// square the logo covers, so sizing by 1/sqrt(fill) gives every logo the same visual area
const ProjectLogo: React.FC<{src: string, alt: string, fill: number}> = ({src, alt, fill}) => {
  const factor: number = 1 / Math.sqrt(fill)
  const size = {xs: Math.round(LOGO_BASE_SIZE.xs * factor), sm: Math.round(LOGO_BASE_SIZE.sm * factor)}

  return (
    <Box
      component='img'
      src={src}
      alt={alt}
      sx={{
        width: size,
        height: size,
        objectFit: 'contain',
        transition: 'transform 0.2s ease-out',
        '&:hover': {transform: 'scale(1.15)'},
      }}
    />
  )
}

export const ProjectsBubbleGraph: React.FC = () => {
  const bubbles: BubbleConfig[] = [
    {
      id: 'fpl',
      icon: <ProjectLogo src={FPL_PROJECT_IMG} alt='FPL Admin' fill={0.89}/>,
      label: 'FPL Admin',
      onClick: () => openExternal(PROJECT_FPL_MLI),
      preview: {url: PROJECT_FPL_MLI},
    },
    {
      id: 'tictactoe',
      icon: <ProjectLogo src={TIC_TAC_TOE_LOGO} alt='TicTacToe Project' fill={0.53}/>,
      label: 'TicTacToe Project',
      onClick: () => openExternal(PROJECT_TICTACTOE),
      preview: {url: PROJECT_TICTACTOE, image: githubPreviewImage(PROJECT_TICTACTOE)},
    },
    {
      id: 'centriq',
      icon: <ProjectLogo src={CENTRIQ_LOGO} alt='Centriq Project' fill={0.5}/>,
      label: 'Centriq Project',
      onClick: () => openExternal(PROJECT_CENTRIQ),
      preview: {url: PROJECT_CENTRIQ, image: githubPreviewImage(PROJECT_CENTRIQ)},
    },
    {
      id: 'stadiumap',
      icon: <ProjectLogo src={STADIUMAP_PROJECT_IMG} alt='Stadiumap' fill={0.58}/>,
      label: 'Stadiumap',
      onClick: () => openExternal(PROJECT_STADIUMAP),
      preview: {url: PROJECT_STADIUMAP, image: STADIUMAP_PREVIEW},
    },
    {
      id: 'balloan',
      icon: <ProjectLogo src={BALLOAN_LOGO} alt='Balloan' fill={0.54}/>,
      label: 'Balloan',
      onClick: () => openExternal(PROJECT_BALLOAN),
      preview: {url: PROJECT_BALLOAN, image: BALLOAN_PREVIEW},
    },
    {
      id: 'weirwood',
      icon: <ProjectLogo src={WEIRWOOD_LOGO} alt='Weirwood' fill={0.62}/>,
      label: 'Weirwood',
      onClick: () => openExternal(PROJECT_WEIRWOOD),
      preview: {url: PROJECT_WEIRWOOD, image: WEIRWOOD_PREVIEW},
    },
    {
      id: 'onion',
      icon: <ProjectLogo src={ONION_LOGO} alt='Onion' fill={0.6}/>,
      label: 'Onion',
      onClick: () => openExternal(PROJECT_ONION),
      preview: {url: PROJECT_ONION, image: ONION_PREVIEW},
    },
    {
      id: 'claude-skills',
      icon: <ProjectLogo src={CLAUDE_SKILLS_LOGO} alt='Claude Skills' fill={0.72}/>,
      label: 'Claude Skills',
      onClick: () => openExternal(PROJECT_CLAUDE_SKILLS),
      preview: {url: PROJECT_CLAUDE_SKILLS, image: githubPreviewImage(PROJECT_CLAUDE_SKILLS)},
    },
  ]

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <BubbleGraph bubbles={bubbles} touchHint='Tap a project to preview it, tap again to open' toChangeCenterIcon={false} initialCenterIcon={<FolderSpecialIcon sx={CENTER_ICON_STYLE}/>} />
    </Box>
  )
}
