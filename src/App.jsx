import { Box, Paper, Typography } from '@mui/material';
import './App.css';
import Board from './components/Board';
import { useState } from 'react';

function App() {
  const [highestScore, setHighestScore] = useState(
    Number(localStorage.getItem('highestScore')) || 0
  );

  // Update highest score in state and localStorage
  const updateHighestScore = (scores) => {
    const maxScore = Math.max(scores.X, scores.O);
    setHighestScore(maxScore);
    localStorage.setItem('highestScore', maxScore);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        textAlign: 'center',
        color: '#ffffffff',
      }}
    >
      {/* Game Title */}
      <Typography variant="h3" gutterBottom sx={{ m: 4 }}>
        🎮 Tic-Tac-Toe
      </Typography>

      
      {/* Highest Score */}
      <Paper
        sx={{
          p: 2,
          m: 2,
          backgroundColor: 'transparent',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '12px',
          textAlign: 'center',
          minWidth: '200px',
          color: '#fff',
        }}
      >
        <Typography variant="h6" gutterBottom>
          🏆 Highest Score: {highestScore}
        </Typography>
      </Paper>

      {/* Game Board */}
      <Board updateHighestScore={updateHighestScore} />

    </Box>
  );
}

export default App;



