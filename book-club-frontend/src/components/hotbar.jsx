import React from 'react';
import { 
    AppBar, 
    Toolbar, 
    IconButton, 
    Typography, 
    Button 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function Hotbar() {
    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Word Up
                    </Typography>
                    <Button color="inherit">Home</Button>
                    <Button color="inherit">Profile</Button>
                </Toolbar>
            </AppBar>
        </>
    );
}
