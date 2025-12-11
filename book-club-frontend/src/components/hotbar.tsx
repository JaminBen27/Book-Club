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
import DeleteIcon from '@mui/icons-material/Delete';
import { HomeRounded, GroupsRounded, PersonAddRounded, PersonRemoveRounded, QuestionMark } from '@mui/icons-material';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Link from 'next/link';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import { Badge, Tooltip, Divider } from '@mui/material';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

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
        width: '50%',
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
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
    },
}));

interface Book {
    key: string;
    title: string;
    author: string;
    coverid: string;
}

interface Notification {
    id: number;
    username: string;
    message: string;
    status: number; // 0: unread, 1: read, 2: deleted
    createdAt: string;
    updatedAt: string;
}

export default function Hotbar() {
    const [query, setquery] = useState<string>("");
    const [book, setBooks] = useState<Book[]>([]);
    const router = useRouter();

    const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
    const menuOpen = Boolean(menuAnchor);
    const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => setMenuAnchor(e.currentTarget);
    const handleMenuClose = () => setMenuAnchor(null);

    // NOTIFICATIONS
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [notifAnchor, setNotifAnchor] = useState<null | HTMLElement>(null);
    const notifOpen = Boolean(notifAnchor);

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            await handleSearch();
        }
    };

    const handleSearch = async () => {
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

    // Fetch notifications from API
    const fetchNotifications = async () => {
        const storedUsername = localStorage.getItem("username");
        if (!storedUsername) return;

        try {
            // Get unread count
            const countRes = await fetch(
                `${API_BASE_URL}/api/notifications/${storedUsername}/count`
            );
            if (countRes.ok) {
                const countData = await countRes.json();
                setUnreadCount(countData.count || 0);
            }

            // Get all notifications (excluding deleted)
            const res = await fetch(
                `${API_BASE_URL}/api/notifications/${storedUsername}`
            );
            if (res.ok) {
                const data = await res.json();
                setNotifications(data);
            }
        } catch (err) {
            console.error("Error fetching notifications:", err);
        }
    };

    // Load notifications on mount and poll every 30 seconds
    useEffect(() => {
        fetchNotifications();

        const interval = setInterval(fetchNotifications, 30000); // Poll every 30 seconds
        return () => clearInterval(interval);
    }, []);

    const openNotifMenu = (e: React.MouseEvent<HTMLElement>) => {
        setNotifAnchor(e.currentTarget);
    };

    const closeNotifMenu = () => {
        setNotifAnchor(null);
    };

    const handleMarkAsRead = async (notificationId: number) => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/notifications/${notificationId}/read`, {
                method: "PUT",
            });

            if (res.ok) {
                // Update local state
                setNotifications(prev =>
                    prev.map(n => n.id === notificationId ? { ...n, status: 1 } : n)
                );
                setUnreadCount(prev => Math.max(0, prev - 1));
            }
        } catch (err) {
            console.error("Error marking notification as read:", err);
        }
    };

    const handleDeleteNotification = async (notificationId: number, event: React.MouseEvent) => {
        event.stopPropagation(); // Prevent triggering the menu item click

        try {
            const res = await fetch(`${API_BASE_URL}/api/notifications/${notificationId}`, {
                method: "DELETE",
            });

            if (res.ok) {
                // Remove from local state
                setNotifications(prev => prev.filter(n => n.id !== notificationId));

                // Update unread count if the deleted notification was unread
                const deletedNotif = notifications.find(n => n.id === notificationId);
                if (deletedNotif?.status === 0) {
                    setUnreadCount(prev => Math.max(0, prev - 1));
                }
            }
        } catch (err) {
            console.error("Error deleting notification:", err);
        }
    };

    const onMarkAllRead = async () => {
        const storedUsername = localStorage.getItem("username");
        if (!storedUsername) return;

        try {
            const res = await fetch(
                `${API_BASE_URL}/api/notifications/${storedUsername}/read-all`,
                { method: "PUT" }
            );

            if (res.ok) {
                // Update all notifications to read
                setNotifications(prev => prev.map(n => ({ ...n, status: 1 })));
                setUnreadCount(0);
            }
        } catch (err) {
            console.error("Error marking all as read:", err);
        }
    };

    const onClearAll = async () => {
        try {
            // Delete all notifications one by one
            await Promise.all(
                notifications.map(n =>
                    fetch(`${API_BASE_URL}/api/notifications/${n.id}`, {
                        method: "DELETE",
                    })
                )
            );

            setNotifications([]);
            setUnreadCount(0);
        } catch (err) {
            console.error("Error clearing all notifications:", err);
        }
    };

    const onClickNotification = async (n: Notification) => {
        // Mark as read if unread
        if (n.status === 0) {
            await handleMarkAsRead(n.id);
        }

        closeNotifMenu();

        // Optional: Add navigation logic based on notification content
        // For example, if notification is about an invitation:
        // if (n.message.includes("invited you")) {
        //     router.push("/invitations");
        // }
    };

    const handleLogout = ()=> {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.clear();
        router.push("/login");
    }

    return (
        <>
            <AppBar position="static">
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1,minWidth: 90}}>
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
                            <MenuItem component={Link} href="/recommendation" onClick={handleMenuClose}>
                                <ListItemIcon>
                                    <QuestionMark fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Recommendations" />
                            </MenuItem>
                            <MenuItem component={Link} href="/login" onClick={handleLogout}>
                                <ListItemIcon>
                                    <PersonRemoveRounded fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Logout" />
                            </MenuItem>
                        </Menu>
                    </Box>

                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: "center",
                            maxWidth: 600,
                            mx: 'auto',
                        }}
                    >
                        <Search>
                            <SearchIconWrapper>
                                <SearchIcon />
                            </SearchIconWrapper>
                            <StyledInputBase
                                placeholder="Search Book..."
                                onKeyDown={handleKeyDown}
                                value={query}
                                onChange={(e) => setquery(e.target.value)}
                                inputProps={{ 'aria-label': 'search' }}
                            />
                        </Search>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 ,minWidth: 90}}>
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
                            PaperProps={{ sx: { width: 360, maxWidth: '90vw', maxHeight: 500 } }}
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

                            <Box sx={{ maxHeight: 350, overflowY: 'auto' }}>
                                {notifications.length === 0 ? (
                                    <MenuItem disabled>
                                        <ListItemText
                                            primary="No notifications"
                                            secondary="You're all caught up!"
                                        />
                                    </MenuItem>
                                ) : (
                                    notifications.map((n) => (
                                        <MenuItem
                                            key={n.id}
                                            onClick={() => onClickNotification(n)}
                                            dense
                                            sx={{
                                                whiteSpace: "normal",
                                                alignItems: "flex-start",
                                                backgroundColor: n.status === 0 ? 'action.hover' : 'transparent',
                                                '&:hover': {
                                                    backgroundColor: n.status === 0
                                                        ? 'action.selected'
                                                        : 'action.hover',
                                                },
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                gap: 1,
                                            }}
                                        >
                                            <ListItemText
                                                primary={n.message}
                                                secondary={new Date(n.createdAt).toLocaleString()}
                                                primaryTypographyProps={{
                                                    sx: {
                                                        whiteSpace: "normal",
                                                        wordBreak: "break-word",
                                                        fontWeight: n.status === 0 ? 700 : 400,
                                                    }
                                                }}
                                                secondaryTypographyProps={{
                                                    sx: { whiteSpace: "normal", fontSize: '0.7rem' }
                                                }}
                                            />
                                            <IconButton
                                                size="small"
                                                onClick={(e) => handleDeleteNotification(n.id, e)}
                                                sx={{ flexShrink: 0 }}
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </MenuItem>
                                    ))
                                )}
                            </Box>

                            <Divider />

                            <Box sx={{ display: 'flex', gap: 1, px: 1, py: 0.5, justifyContent: 'flex-end' }}>
                                <Button size="small" onClick={onMarkAllRead} disabled={unreadCount === 0}>
                                    Mark all read
                                </Button>
                                <Button size="small" color="error" onClick={onClearAll} disabled={notifications.length === 0}>
                                    Clear all
                                </Button>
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