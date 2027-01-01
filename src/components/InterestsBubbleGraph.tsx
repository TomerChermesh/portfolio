import React from 'react'
import { Box, Typography, useMediaQuery } from '@mui/material'
import { PHONE_QUERY } from '../views/ProjectsView'
import { PhoneDial } from './PhoneDial'
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer'
import SportsFootballIcon from '@mui/icons-material/SportsFootball'
import SportsBasketballIcon from '@mui/icons-material/SportsBasketball'
import CandlestickChartIcon from '@mui/icons-material/CandlestickChart'
import BeachAccessIcon from '@mui/icons-material/BeachAccess'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import LocalAirportIcon from '@mui/icons-material/LocalAirport'
import Diversity1Icon from '@mui/icons-material/Diversity1'
import TvIcon from '@mui/icons-material/Tv'

import { BubbleGraph } from './BubbleGraph'
import { BubbleConfig } from '../types/bubble'
import { CENTER_ICON_STYLE, ICON_STYLE } from '../constants/style'
import InterestsIcon from '@mui/icons-material/Interests'


export const InterestsBubbleGraph: React.FC = () => {
  const bubbles: BubbleConfig[] = [
    {
      id: 'football',
      label: 'Football',
      icon: <SportsSoccerIcon sx={ICON_STYLE} />
    },
    {
      id: 'basketball',
      label: 'Basketball',
      icon: <SportsBasketballIcon sx={ICON_STYLE} />
    },
    {
      id: 'americanFootball',
      label: 'NFL',
      icon: <SportsFootballIcon sx={ICON_STYLE} />
    },
    {
      id: 'gaming',
      label: 'Gaming',
      icon: <SportsEsportsIcon sx={ICON_STYLE} />
    },
    {
      id: 'moviesNTv',
      label: 'Movies & TV',
      icon: <TvIcon sx={ICON_STYLE} />
    },
    {
      id: 'stockMarket',
      label: 'Stock Market',
      icon: <CandlestickChartIcon sx={ICON_STYLE} />
    },
    {
      id: 'beachNSea',
      label: 'Beach & Sea',
      icon: <BeachAccessIcon sx={ICON_STYLE} />
    },
    {
      id: 'travel',
      label: 'Traveling',
      icon: <LocalAirportIcon sx={ICON_STYLE} />
    },
    {
      id: 'familyNFriends',
      label: 'Family & Friends',
      icon: <Diversity1Icon sx={ICON_STYLE} />
    }
  ]

  const isPhone = useMediaQuery(PHONE_QUERY, {noSsr: true})

  // Phones: the interests turn on the same dial as the home screen, with the name in the center
  if (isPhone) {
    return (
      <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
        '&::before': { content: '""', flex: '1 1 0' }, '&::after': { content: '""', flex: '2 1 0' } }}>
        <Typography component='h1' sx={{ fontSize: 28, fontWeight: 600, color: '#e5e7eb', mb: 3, flexShrink: 0 }}>Interests</Typography>
        <PhoneDial bubbles={bubbles} label='Interests. Turn the dial or use the arrow keys'/>
      </Box>
    )
  }

  return (
    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <BubbleGraph bubbles={bubbles}  toChangeCenterIcon={false} initialCenterIcon={<InterestsIcon sx={CENTER_ICON_STYLE}/>}/>
    </Box>
  )
}
