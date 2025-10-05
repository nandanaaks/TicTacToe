import { Box, Button, Stack, Typography } from '@mui/material';
import React, { useState, useEffect } from 'react';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import Cell from './Cell';
import ScoreBoard from './ScoreBoard';
import '../App.css';

function Board({ updateHighestScore }) {
    const [board, setBoard] = useState(Array(9).fill(""));
    const [currentPlayer, setCurrentPlayer] = useState('✖️');
    const [scores, setScores] = useState({ X: 0, O: 0, Draws: 0 });
    const [winner, setWinner] = useState(null);
    const [message, setMessage] = useState('Current Player: ❌');

    useEffect(() => {
        // Update message
        if (!winner) setMessage(`Current Player: ${currentPlayer}`);
    }, [currentPlayer, winner, setMessage]);

    useEffect(() => {
        // Update highest score
        updateHighestScore(scores);
    }, [scores, updateHighestScore]);

    const handleClick = (index) => {
        if (board[index] === "" && !winner) {
            const newBoard = [...board];
            newBoard[index] = currentPlayer;
            setBoard(newBoard);

            const result = checkWinner(newBoard);
            if (result) {
                setWinner(result);
                if (result === '✖️') setScores(prev => ({ ...prev, X: prev.X + 1 }));
                else if (result === '⭕') setScores(prev => ({ ...prev, O: prev.O + 1 }));
                else setScores(prev => ({ ...prev, Draws: prev.Draws + 1 }));

                setMessage(result === 'Draw' ? "It's a Draw!" : `${result} Wins!`);
            } else {
                setCurrentPlayer(currentPlayer === '✖️' ? '⭕' : '✖️');
            }
        }
    };

    const checkWinner = (board) => {
        const winCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        for (let [a, b, c] of winCombos) {
            if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
        }
        if (board.every(cell => cell !== "")) return 'Draw';
        return null;
    };

    const resetBoard = () => {
        setBoard(Array(9).fill(""));
        setCurrentPlayer('✖️');
        setWinner(null);
        setMessage(`Current Player: ✖️`);
    };

    const resetScores = () => {
        setScores({ X: 0, O: 0, Draws: 0 });
        setBoard(Array(9).fill(""));
    };

    return (
        <>
            <ScoreBoard scores={scores} />
            {/* Message */}
            <Typography
                variant="subtitle1"
                gutterBottom
                sx={{ color: '#889399ff', m: 2}}
            >
                {message}
            </Typography>

            <Box sx={{ p: 2,  borderRadius: "15px", backgroundColor: "#2b263b50" }}>


                <Stack spacing={2}>
                    {[0, 1, 2].map(row => (
                        <Stack key={row} direction="row" spacing={2} sx={{ justifyContent: "center", alignItems: "center" }}>
                            {board.slice(row * 3, row * 3 + 3).map((cell, i) => (
                                <Cell key={row * 3 + i} value={cell} onClick={() => handleClick(row * 3 + i)} />
                            ))}
                        </Stack>
                    ))}
                </Stack>
            </Box>
            <Stack direction="row" spacing={2} justifyContent="center" m={4}>
                <Button className='btn' onClick={resetBoard} sx={{ borderRadius: '12px', color: '#f3e5f5', border: '1px solid rgba(255, 255, 255, 1)' }}>
                    <RestartAltIcon /> New Game
                </Button>
                <Button className='btn' onClick={resetScores} sx={{ borderRadius: '12px', color: '#f3e5f5', border: '1px solid rgba(255, 255, 255, 1)', }}>
                    <EmojiEventsIcon /> Reset Scores
                </Button>
            </Stack>
        </>
    );
}

export default Board;
