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
} from "@mui/material";
import Hotbar from "@/components/hotbar";

const addBookToReadingList = async (bookData: any) => {
    try {
        const response = await fetch('http://localhost:8080/book/addBook', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookData),
        });

        if (!response.ok) {
            throw new Error('Failed to add book to reading list');
        }

        const data = await response.text();
        return { success: true, message: data };
    } catch (error) {
        console.error('Error adding book:', error);
        return { success: false, message: 'Failed to add book' };
    }
};

export default function BookPage() {
    const router = useRouter();
    const id = router.query.id as string | undefined;

    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [book, setBook] = React.useState<any | null>(null);
    const [group, setGroup] = React.useState<any | null>(null);

    const [snackbar, setSnackbar] = React.useState({
        open: false,
        message: "",
        severity: "success" as "success" | "error"
    });
    const [addingToList, setAddingToList] = React.useState(false);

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
            } catch { }
        }
    }, [id]);

    const handleAddToReadingList = async () => {
        // Get username from localStorage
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

        const bookData = {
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
        } else {
            setSnackbar({
                open: true,
                message: "Failed to add book",
                severity: "error"
            });
        }
    };

    const handleAddToReadingGroup = () => {
        const username = typeof window !== "undefined"
            ? localStorage.getItem("username")
            : null;
        const groupData = {
            username: username,
            group_id: group.group_id,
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
                                    onClick={handleAddToReadingGroup}
                                >
                                    Add to Reading Group
                                </Button>
                            </Stack>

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
        </>
    );
}