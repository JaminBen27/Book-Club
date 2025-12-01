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
import { HomeRounded, GroupsRounded, PersonAddRounded } from '@mui/icons-material';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Link from 'next/link';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import { Badge, Tooltip, Divider } from '@mui/material';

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

    // NOTIFICATIONS //
    type Notification = {
        id: string;
        text: string;
        href?: string;
        createdAt?: string; // ISO string
        read?: boolean;
    };
      
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);
    const notifOpen = Boolean(notifAnchor);
      
      // Load notifications from localStorage (or bootstrap mocks)
    useEffect(() => {
        try {
          const raw = localStorage.getItem("notifications");
          if (raw) {
            const parsed = JSON.parse(raw) as Notification[];
            setNotifications(Array.isArray(parsed) ? parsed : []);
          } else {
            // simple bootstrap demo items
            const demo: Notification[] = [
              { id: "1", text: "Welcome to Word Up!", createdAt: new Date().toISOString(), read: false },
              { id: "2", text: "Dune was added to your reading list", createdAt: new Date().toISOString(), read: false },
              { id: "3", text: "New message in Group 1", createdAt: new Date().toISOString(), read: true },
            ];
            setNotifications(demo);
            localStorage.setItem("notifications", JSON.stringify(demo));
          }
        } catch {
          setNotifications([]);
        }
    }, []);
      
    const unreadCount = notifications.reduce((n, it) => n + (it.read ? 0 : 1), 0);
      
    const openNotifMenu = (e: React.MouseEvent<HTMLElement>) => setNotifAnchor(e.currentTarget);
    const closeNotifMenu = () => setNotifAnchor(null);
      
    const persist = (items: Notification[]) => {
        setNotifications(items);
        try {
          localStorage.setItem("notifications", JSON.stringify(items));
        } catch {}
    };
      
    const onMarkAllRead = () => {
        const next = notifications.map(n => ({ ...n, read: true }));
        persist(next);
    };
      
    const onClearAll = () => {
        persist([]);
    };
      
    const onClickNotification = (n: Notification) => {
        // mark single read
        const next = notifications.map(x => (x.id === n.id ? { ...x, read: true } : x));
        persist(next);
        // optional navigation if href present
        if (n.href) router.push(n.href);
        closeNotifMenu();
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
                            <MenuItem component={Link} href="/join-requests" onClick={handleMenuClose}>
                                <ListItemIcon>
                                    <PersonAddRounded fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Join Requests" />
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

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {/* Notifications */}
                        <Tooltip title="Notifications">
                            <IconButton
                                color="inherit"
                                aria-label="open notifications"
                                aria-controls={notifOpen ? "notifications-menu" : undefined}
                                aria-haspopup="true"
                                aria-expanded={notifOpen ? "true" : undefined}
                                onClick={openNotifMenu}
                            >
                                <Badge badgeContent={unreadCount} color="error" max={9}>
                                    <NotificationsNoneRoundedIcon />
                                </Badge>
                            </IconButton>
                        </Tooltip>

                        <Menu
                            id="notifications-menu"
                            anchorEl={notifAnchor}
                            open={notifOpen}
                            onClose={closeNotifMenu}
                            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                            transformOrigin={{ vertical: "top", horizontal: "right" }}
                            PaperProps={{ sx: { width: 320, maxWidth: '90vw' } }}
                        >
                            <Box sx={{ px: 2, py: 1 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                    Notifications
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {unreadCount} unread
                                </Typography>
                            </Box>

                            <Divider />

                            {notifications.length === 0 ? (
                                <MenuItem disabled>
                                    <ListItemText primary="No notifications" secondary="You're all caught up!" />
                                </MenuItem>
                            ) : (
                                notifications.map((n) => (
                                    <MenuItem 
                                        key={n.id} 
                                        onClick={() => onClickNotification(n)} 
                                        dense 
                                        sx={{ whiteSpace: "normal", alignItems: "flex-start" }}
                                    >
                                        <ListItemText
                                            primary={n.text}
                                            secondary={
                                                n.createdAt
                                                ? new Date(n.createdAt).toLocaleString()
                                                : undefined
                                            }
                                            primaryTypographyProps={{
                                                sx: {
                                                whiteSpace: "normal",
                                                wordBreak: "break-word",
                                                fontWeight: n.read ? 400 : 700
                                                }
                                            }}
                                            secondaryTypographyProps={{
                                                sx: { whiteSpace: "normal" }
                                            }}
                                        />
                                    </MenuItem>
                                ))
                            )}

                            <Divider />

                            <Box sx={{ display: 'flex', gap: 1, px: 1, py: 0.5, justifyContent: 'flex-end' }}>
                                <Button size="small" onClick={onMarkAllRead}>Mark all read</Button>
                                <Button size="small" color="error" onClick={onClearAll}>Clear all</Button>
                            </Box>
                        </Menu>

                        {/* Profile */}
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