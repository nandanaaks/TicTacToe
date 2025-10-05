import { Paper, Stack, Typography } from '@mui/material'
import React from 'react'
import '../App.css';

function ScoreBoard({scores}) {
  return (
    <>
      {/* ScoreBoard */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 1, sm: 2, md: 4 }}
        sx={{
          justifyContent: "center",
          alignItems: "center",

        }}
      >
        <Paper className='score' elevation={0} sx={{
          backgroundColor: ' #0d0a1bff',
          border: '1px solid #1568c7bf',
          color: '#fff',
        }}>
          <Typography variant="h6" gutterBottom >❌ {scores.X}</Typography>
          <Typography variant="body2" gutterBottom>Player 1</Typography>
        </Paper>
        <Paper className='score' elevation={0} sx={{
          backgroundColor: ' #0d0a1bff',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          color: '#fff',
        }}>
          <Typography variant="h6" gutterBottom>➖ {scores.Draws}</Typography>
          <Typography variant="body2" gutterBottom>Draws</Typography>
        </Paper>
        <Paper className='score' elevation={0} sx={{
          backgroundColor: ' #0d0a1bff',
          border: '1px solid rgba(224, 113, 21, 0.75)',
          color: '#fff',
        }}>
          <Typography variant="h6" gutterBottom>⭕ {scores.O}</Typography>
          <Typography variant="body2" gutterBottom>Player 2</Typography>
        </Paper>
      </Stack>
      </>
  )
}

export default ScoreBoard