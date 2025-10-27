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
    styled,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { HomeRounded, GroupsRounded } from '@mui/icons-material';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Link from 'next/link';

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

interface Book {
    key: string;
    title: string;
    author: string;
    coverid: string; // example: https://covers.openlibrary.org/b/id/8153054-M.jpg
}

export default function Hotbar() {

    const [query, setquery] = useState<string>("");
    const [book, setBooks] = useState<Book[]>([]);
    const router = useRouter();

    const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
    const menuOpen = Boolean(menuAnchor);
    const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => setMenuAnchor(e.currentTarget);
    const handleMenuClose = () => setMenuAnchor(null);

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            await handleSearch();
        }
    };

    const handleSearch = async () => {

        // Check if query is empty
        if (!query || query.trim() === '') {
            alert('Please enter a search query');
            return;
        }

        const response = await searchService({query: query});
        response.data.forEach((book: Book) => {
            console.log('Book:', book);
            console.log(`Title: ${book.title}, Author: ${book.author}`);
            console.log(`Author: ${book.author}`);
            console.log(book.coverid);
        });

        router.push(`/search-results?query=${encodeURIComponent(query)}`);
    };

    return (
        <>
            <AppBar position="static">
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <IconButton
                            edge="start"
                            color="inherit"
                            aria-label="open navigation menu"
                            aria-controls={menuOpen ? "hotbar-menu" : undefined}
                            aria-haspopup="true"
                            aria-expanded={menuOpen ? "true" : undefined}
                            onClick={handleMenuOpen}
                        >
                            <MenuIcon />
                        </IconButton>

                        <IconButton
                            color="inherit"
                            aria-label="go back"
                            onClick={() => router.back()}
                        >
                            <ArrowBackIcon />
                        </IconButton>

                        <Menu
                            id="hotbar-menu"
                            anchorEl={menuAnchor}
                            open={menuOpen}
                            onClose={handleMenuClose}
                            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                            transformOrigin={{ vertical: "top", horizontal: "left" }}
                        >
                            <MenuItem component={Link} href="/home" onClick={handleMenuClose}>
                                <ListItemIcon>
                                    <HomeRounded fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Home" />
                            </MenuItem>
                            <MenuItem component={Link} href="/clubs" onClick={handleMenuClose}>
                                <ListItemIcon>
                                    <GroupsRounded fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Clubs" />
                            </MenuItem>
                        </Menu>

                    </Box>

                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            justifyContent: 'center',
                            maxWidth: 600,
                            mx: 'auto',
                        }}

                    >
                        <Search>
                            <SearchIconWrapper>
                                <SearchIcon />
                            </SearchIconWrapper>
                            <StyledInputBase
                                placeholder="Search…"
                                onKeyDown={handleKeyDown}
                                value={query}
                                onChange={(e) => setquery(e.target.value)}
                                inputProps={{ 'aria-label': 'search' }}
                            />
                        </Search>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton color="inherit" sx={{ p: 0 }} href="/profile">
                            <Avatar alt="Profile" src="/placeholder.png" sx={{ width: 40, height: 40 }}>
                                P
                            </Avatar>
                        </IconButton>
                    </Box>
                </Toolbar>
            </AppBar>
        </>
    );
}