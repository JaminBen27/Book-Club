import React from 'react';
import { 
    AppBar, 
    Toolbar, 
    IconButton, 
    Typography, 
    Button,
    Avatar,
    Box,
    InputBase,
    alpha,
    styled
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        width: '50%', // adjust width as desired
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // add space for the search icon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
    },
}));

export default function Hotbar() {
    return (
        <>
            <AppBar position="static">
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
                            <MenuIcon />
                        </IconButton>
                    </Box>

                    <Box 
                        sx={{
                            position: 'absolute',
                            left: '60%',
                            transform: 'translateX(-50%)',
                            width: { xs: '70%', sm: '60%', md: '50%' },
                            maxWidth: 560,
                            }}
                        >
                        <Search>
                            <SearchIconWrapper>
                                <SearchIcon />
                            </SearchIconWrapper>
                            <StyledInputBase
                                placeholder="Search…"
                                inputProps={{ 'aria-label': 'search' }}
                            />
                        </Search>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Button color="inherit" sx={{ mr: 1 }}>Home</Button>
                        <IconButton color="inherit" sx={{ p: 0 }}>
                            <Avatar alt="Profile" src="" sx={{ width: 40, height: 40 }}>
                                P
                            </Avatar>
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>
        </>
    );
}
