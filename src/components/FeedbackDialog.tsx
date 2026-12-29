import React, { useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Typography } from '@mui/material'
import { FONT_MONO } from '../constants/style'

const MAX = 1000

type Status = 'idle' | 'sending' | 'sent' | 'error'

const ERRORS: Record<string, string> = {
  too_many: 'That is enough notes from this device for today. Try again tomorrow.',
  empty: 'Write a few words first.',
}

interface FeedbackDialogProps {
  open: boolean
  onClose: () => void
}

// A short note to Tomer. Nothing identifies the sender; it is stored and read on his admin site.
export const FeedbackDialog: React.FC<FeedbackDialogProps> = ({ open, onClose }) => {
  const [message, setMessage] = useState<string>('')
  const [website, setWebsite] = useState<string>('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string>('')

  const close = (): void => {
    if (status === 'sending') return
    onClose()
    if (status === 'sent') {
      setMessage('')
      setStatus('idle')
    }
  }

  const send = async (event: React.FormEvent): Promise<void> => {
    event.preventDefault()
    if (!message.trim()) {
      setError(ERRORS.empty)
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({app: 'portfolio', message, page: location.pathname, website}),
      })
      const data = (await res.json().catch(() => ({}))) as {error?: string}
      if (!res.ok) throw new Error(data.error ?? '')
      setStatus('sent')
    } catch (e) {
      setStatus('error')
      setError(ERRORS[(e as Error).message] ?? 'The note was not sent. Check your connection and try again.')
    }
  }

  return (
    <Dialog open={open} sx={{'& .MuiButton-root': {textTransform: 'none', fontWeight: 600}}} onClose={close} fullWidth maxWidth='xs' aria-labelledby='feedback-title'
      slotProps={{paper: {sx: {bgcolor: '#0b1120', backgroundImage: 'none', color: '#e5e7eb', border: '1px solid rgba(148,163,184,0.25)', borderRadius: 3}}}}>
      {status === 'sent' ? (
        <>
          <DialogTitle id='feedback-title' sx={{fontFamily: FONT_MONO, fontSize: 16}}>Thanks, got it</DialogTitle>
          <DialogContent>
            <Typography sx={{color: '#8b95a3', fontSize: 14}}>Your note reached Tomer. It holds no name or email, so there is no reply.</Typography>
          </DialogContent>
          <DialogActions sx={{px: 3, pb: 2}}><Button onClick={close}>Close</Button></DialogActions>
        </>
      ) : (
        <Box component='form' onSubmit={send} noValidate>
          <DialogTitle id='feedback-title' sx={{fontFamily: FONT_MONO, fontSize: 16}}>Send feedback</DialogTitle>
          <DialogContent>
            <Typography sx={{color: '#8b95a3', fontSize: 14, mb: 2}}>Something broken, unclear or worth adding? A few words help. No name or email is kept.</Typography>
            <TextField
              label='Your note'
              value={message}
              onChange={e => { setMessage(e.target.value.slice(0, MAX)); setError('') }}
              multiline minRows={4} fullWidth autoFocus
              error={Boolean(error)}
              helperText={error || `${message.length}/${MAX}`}
              slotProps={{formHelperText: {'aria-live': 'polite'} as object}}
            />
            {/* Hidden from people; bots fill it in */}
            <Box component='input' aria-hidden tabIndex={-1} autoComplete='off' value={website} onChange={e => setWebsite((e.target as HTMLInputElement).value)}
              sx={{position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0}}/>
          </DialogContent>
          <DialogActions sx={{px: 3, pb: 2}}>
            <Button onClick={close} disabled={status === 'sending'}>Cancel</Button>
            <Button type='submit' variant='contained' disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send note'}</Button>
          </DialogActions>
        </Box>
      )}
    </Dialog>
  )
}
