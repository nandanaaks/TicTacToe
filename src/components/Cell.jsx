import { Paper } from '@mui/material'
import React from 'react'
import '../App.css';

function Cell({ value, onClick }) {
    
  return (
    <>
        <Paper  onClick={!value ? onClick : null} className='cell' sx={{ backgroundColor: "#928f9e28", }}>
            {value}
        </Paper>
    </>
  )
}

export default Cell