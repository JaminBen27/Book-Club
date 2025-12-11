import * as React from "react";
import { useRouter } from "next/router";
import {
    Box,
    Button,
    Card,
    CardContent,
    CardMedia,
    Chip,
    CircularProgress,
    Container,
    Grid,
    Stack,
    Typography,
    Alert,
    Snackbar,
    Menu,
    MenuItem,
    ListItemText,
} from "@mui/material";
import Hotbar from "@/components/hotbar";
import WatsonButton from "@/components/watson-button";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Book {
    bookId: string;
    title: string;
    author: string | string[];
    description: string;
    coverid?: string;
    genre: string | string[];
}

interface BookData {
    username: string;
    title: string;
    author: string | string[];
    bookId: string;
    url?: string;
    description: string;
    genre: string | string[];
}

interface GroupLog {
    id: number;
    username: string;
    groupId: number;
}

interface BookClub {
    id: number;
    name: string;
    ownerName?: string;
    description: string;
    location: string;
    meetingSchedule: string;
    isPrivate?: boolean;
}

const addBookToReadingList = async (bookData: BookData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/book/addBook`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            return { success: false, message: errorText || 'Failed to add book to reading list' };
        }

        const data = await response.text();
        return { success: true, message: data };
    } catch (error) {
        console.error('Error adding book:', error);
        return { success: false, message: 'Failed to add book' };
    }
};

type Notification = {
    id: string;
    text: string;
    href?: string;
    createdAt: string; // ISO timestamp
    read: boolean;
  };
  
function addNotification(text: string, href?: string) {
    if (typeof window === "undefined") return;
  
    try {
      const raw = localStorage.getItem("notifications");
      const arr: Notification[] = raw ? JSON.parse(raw) : [];
      const newItem: Notification = {
        id: `${Date.now()}`,             // simple unique id
        text,
        href,                            // e.g., link back to the book/profile
        createdAt: new Date().toISOString(),
        read: false,
      };
      const next = [newItem, ...arr];    // newest first
      localStorage.setItem("notifications", JSON.stringify(next));
    } catch {
      // If parsing fails, reset to just this one item
      const fallback: Notification[] = [{
        id: `${Date.now()}`,
        text,
        href,
        createdAt: new Date().toISOString(),
        read: false,
      }];
      localStorage.setItem("notifications", JSON.stringify(fallback));
    }
}

export default function BookPage() {
    const router = useRouter();
    const id = router.query.id as string | undefined;

    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [book, setBook] = React.useState<Book | null>(null);
    const [clubs, setClubs] = React.useState<BookClub[]>([]);
    const [loadingClubs, setLoadingClubs] = React.useState(false);

    const [snackbar, setSnackbar] = React.useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error"
    });
    const [addingToList, setAddingToList] = React.useState(false);
    const [addingToGroup, setAddingToGroup] = React.useState(false);

    // Menu state
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const menuOpen = Boolean(anchorEl);

    React.useEffect(() => {
        if (!id) return;

        const cached = typeof window !== "undefined"
            ? sessionStorage.getItem("selectedBook")
            : null;

        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                if (parsed?.bookId) {
                    setBook(parsed);
                    setLoading(false);
                    return;
                }
            } catch (error) {
                console.error('Error parsing cached book:', error); }
        }
    }, [id]);

    // Fetch user's clubs
    const fetchUserClubs = async () => {
        const username = typeof window !== "undefined"
            ? localStorage.getItem("username")
            : null;

        if (!username) return;

        setLoadingClubs(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/groupLog/user/${username}`);

            if (!res.ok) {
                console.error(`Failed to fetch group logs: ${res.status} ${res.statusText}`);
                setLoadingClubs(false);
                return;
            }

            const text = await res.text();
            if (!text.trim()) {
                console.log("No group logs found for user");
                setClubs([]);
                setLoadingClubs(false);
                return;
            }

            const groupLogs: GroupLog[] = JSON.parse(text);

            const clubFetches = groupLogs.map(async (log) => {
                try {
                    const clubRes = await fetch(`${API_BASE_URL}/api/bookClubs/${log.groupId}`);
                    if (!clubRes.ok) {
                        console.error(`Failed to fetch club ${log.groupId}`);
                        return null;
                    }
                    const clubText = await clubRes.text();
                    if (!clubText.trim()) {
                        return null;
                    }
                    return JSON.parse(clubText) as BookClub;
                } catch (err) {
                    console.error(`Error parsing club ${log.groupId}:`, err);
                    return null;
                }
            });

            const clubData = await Promise.all(clubFetches);
            const validClubs = clubData.filter((club): club is BookClub => club !== null);
            setClubs(validClubs);
        } catch (err) {
            console.error("Error loading user's clubs", err);
        }
        setLoadingClubs(false);
    };

    const handleAddToReadingList = async () => {
        const username = typeof window !== "undefined"
            ? localStorage.getItem("username")
            : null;

        if (!username) {
            setSnackbar({
                open: true,
                message: "Please log in to add books to your reading list",
                severity: "error"
            });
            return;
        }

        if (!book) {
            setSnackbar({
                open: true,
                message: "Book data not available",
                severity: "error"
            });
            return;
        }

        setAddingToList(true);

        const bookData: BookData = {
            username: username,
            title: book.title,
            author: book.author,
            bookId: book.bookId,
            url: book.coverid,
            description: book.description,
            genre: book.genre
        };
        const result = await addBookToReadingList(bookData);

        setAddingToList(false);

        if (result.success) {
            setSnackbar({
                open: true,
                message: "Book added to reading list successfully!",
                severity: "success"
            });

            addNotification(`Added “${book.title}” to your reading list`, `/book/${book.bookId}`);
        } else {
            setSnackbar({
                open: true,
                message: result.message,
                severity: "error"
            });
        }
    };

    const handleOpenGroupMenu = async (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        if (clubs.length === 0) {
            await fetchUserClubs();
        }
    };

    const handleCloseGroupMenu = () => {
        setAnchorEl(null);
    };

    const handleAddToGroup = async (groupName: string) => {
        handleCloseGroupMenu();

        if (!book) {
            setSnackbar({
                open: true,
                message: "Book data not available",
                severity: "error"
            });
            return;
        }

        setAddingToGroup(true);

        const bookData: BookData = {
            username: groupName, // Using group name as username
            title: book.title,
            author: book.author,
            bookId: book.bookId,
            url: book.coverid,
            description: book.description,
            genre: book.genre
        };

        const result = await addBookToReadingList(bookData);

        setAddingToGroup(false);

        if (result.success) {
            setSnackbar({
                open: true,
                message: `Book added to ${groupName}'s reading list!`,
                severity: "success"
            });

            addNotification(`Added “${book.title}” to ${groupName}'s reading list`, `/book/${book.bookId}`);
        } else {
            setSnackbar({
                open: true,
                message: result.message,
                severity: "error"
            });
        }
    };

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Stack alignItems="center" justifyContent="center" sx={{ minHeight: 300 }}>
                    <CircularProgress />
                </Stack>
            </Container>
        );
    }

    if (error || !book) {
        return (
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Stack spacing={2} alignItems="center">
                    <Alert severity="error">{error || "Book not found."}</Alert>
                    <Button variant="outlined" onClick={() => router.back()}>Back</Button>
                </Stack>
            </Container>
        );
    }

    const title = book.title ?? "Untitled";
    const author = Array.isArray(book.author) ? book.author.join(", ") : (book.author ?? "Unknown");
    const coverid = book.coverid ?? "/placeholder.png";
    const description = book.description ?? "No description available.";
    const genre = Array.isArray(book.genre) ? book.genre : [];

    return (
        <>
            <Hotbar />
            <Container maxWidth="lg" sx={{ py: 5 }}>
                <Grid container spacing={3}>
                    {/* Cover + Back */}
                    <Grid>
                        <Card>
                            {/* fixed aspect for consistent sizing */}
                            <Box sx={{ position: "relative", width: "100%", aspectRatio: "3 / 4" }}>
                                <CardMedia
                                    component="img"
                                    image={coverid}
                                    alt={`${title} cover`}
                                    sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                    onError={(e) => ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")}
                                    referrerPolicy="no-referrer"
                                />
                            </Box>
                        </Card>

                        <Stack direction="row" spacing={1} mt={2}>
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={() => router.back()}
                            >
                                Back
                            </Button>
                        </Stack>
                    </Grid>

                    {/* Details + Actions */}
                    <Grid width="100%">
                        <Stack spacing={2}>
                            <Typography variant="h4" fontWeight={800} lineHeight={1.2}>
                                {title}
                            </Typography>
                            <Typography variant="subtitle1" color="text.secondary">
                                {author}
                            </Typography>

                            {/* Genre chips */}
                            {genre.length > 0 && (
                                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                                    {genre.map((g: string, idx: number) => (
                                        <Chip key={idx} label={g} size="small" />
                                    ))}
                                </Stack>
                            )}

                            {/* Action buttons with functionality */}
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                                <Button
                                    variant="contained"
                                    onClick={handleAddToReadingList}
                                    disabled={addingToList}
                                >
                                    {addingToList ? "Adding..." : "Add to Reading List"}
                                </Button>
                                <Button
                                    variant="outlined"
                                    onClick={handleOpenGroupMenu}
                                    disabled={addingToGroup}
                                >
                                    {addingToGroup ? "Adding..." : "Add to Reading Group"}
                                </Button>
                            </Stack>

                            {/* Group selection menu */}
                            <Menu
                                anchorEl={anchorEl}
                                open={menuOpen}
                                onClose={handleCloseGroupMenu}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'left',
                                }}
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                            >
                                {loadingClubs ? (
                                    <MenuItem disabled>
                                        <CircularProgress size={20} sx={{ mr: 2 }} />
                                        Loading groups...
                                    </MenuItem>
                                ) : clubs.length === 0 ? (
                                    <MenuItem disabled>
                                        <ListItemText primary="No groups available" />
                                    </MenuItem>
                                ) : (
                                    clubs.map((club) => (
                                        <MenuItem
                                            key={club.id}
                                            onClick={() => handleAddToGroup(club.name)}
                                        >
                                            <ListItemText
                                                primary={club.name}
                                                secondary={club.description}
                                            />
                                        </MenuItem>
                                    ))
                                )}
                            </Menu>

                            {/* Description */}
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>Description</Typography>
                                    <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                                        {description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Stack>
                    </Grid>
                </Grid>
            </Container>

            {/* Success/Error notification */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar({ ...snackbar, open: false })}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    severity={snackbar.severity}
                    sx={{ width: '100%' }}
                    onClose={() => setSnackbar({ ...snackbar, open: false })}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
            <WatsonButton />
        </>
    );
}