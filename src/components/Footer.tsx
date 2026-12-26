import React from 'react'
import { Box, Typography } from '@mui/material'

const Footer: React.FC = () => {
  return (
    <Box
      component='footer'
      sx={{ py: 2, px: 2, textAlign: 'center', mt: 'auto' }}
    >
      <Typography variant='body2'>
          {/* Each part stays on one line, so phones break between the two parts and not inside them */}
          <Box component='b' sx={{ whiteSpace: 'nowrap' }}>© {new Date().getFullYear()} by Tomer Chermesh</Box>
          {' '}
          <Box component='span' sx={{ whiteSpace: 'nowrap' }}>// last updated: {__BUILD_DATE__}</Box>
      </Typography>
    </Box>
  )
}

export default Footer
