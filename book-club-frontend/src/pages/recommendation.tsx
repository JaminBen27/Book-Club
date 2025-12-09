import {useEffect, useState} from "react";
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
    Stack,
    Typography,
    Alert,
} from "@mui/material";
import Hotbar from "@/components/hotbar";
import WatsonButton from "@/components/watson-button";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
console.log('API_BASE_URL:', API_BASE_URL);

interface Book {
    bookId: string;
    title: string;
    author: string[];
    description: string;
    coverid?: string | null;
    genre: string[];
}

const RECOMMENDATIONS_STORAGE_KEY = 'bookRecommendations';

async function getRecommendations(books: any[]): Promise<Book[]> {
    const requestBody = {
        books: books.map(b => ({
            author: typeof b.author === 'string' ? b.author.split(', ') : b.author,
            genre: typeof b.genre === 'string' ? b.genre.split(', ') : b.genre
        }))
    };

    const response = await fetch(`${API_BASE_URL}/recommendation/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        throw new Error('Failed to get recommendations');
    }

    const data = await response.json();
    console.log('Backend response:', data);

    // Handle both single book and array responses
    if (Array.isArray(data)) {
        return data;
    } else if (data && typeof data === 'object') {
        // Backend returned a single book, wrap it in an array
        return [data];
    }

    return [];
}

async function getReadList(username: string | null) {
    const url = `${API_BASE_URL}/book/getBooks?username=${username}`;

    const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        throw new Error(`Error making request: ${response.status}`);
    }

    return await response.json();
}

function getStoredRecommendations(): Book[] {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(RECOMMENDATIONS_STORAGE_KEY);
    if (!stored) return [];

    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

function storeRecommendations(recommendations: Book[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(RECOMMENDATIONS_STORAGE_KEY, JSON.stringify(recommendations));
}

function popRecommendation(): Book | null {
    const recommendations = getStoredRecommendations();
    if (recommendations.length === 0) return null;

    const [first, ...rest] = recommendations;
    storeRecommendations(rest);
    return first;
}

export default function RecommendationPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [recommendation, setRecommendation] = useState<Book | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleGetRecommendation = async () => {
        setLoading(true);
        setError(null);
        setRecommendation(null);

        try {
            // Check if we have stored recommendations
            let storedRecommendations = getStoredRecommendations();

            // If no stored recommendations, fetch from backend
            if (storedRecommendations.length === 0) {
                if (typeof window === "undefined") return;
                const username = localStorage.getItem("username");
                const books = await getReadList(username);

                if (!books || books.length === 0) {
                    setError("You need to add books to your reading list first!");
                    setLoading(false);
                    return;
                }

                // Fetch 20 recommendations from backend
                const fetchedRecommendations = await getRecommendations(books);

                // Handle both single book and array responses
                storedRecommendations = Array.isArray(fetchedRecommendations)
                    ? fetchedRecommendations
                    : [fetchedRecommendations];

                storeRecommendations(storedRecommendations);
            }

            // Pop the first recommendation
            const nextRecommendation = popRecommendation();

            if (nextRecommendation) {
                setRecommendation(nextRecommendation);
            } else {
                setError("No recommendations available. Please try again.");
            }
        } catch (err) {
            console.error("Error getting recommendation:", err);
            setError("Failed to get recommendation. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleViewBook = () => {
        if (recommendation) {
            sessionStorage.setItem("selectedBook", JSON.stringify(recommendation));
            router.push(`/book/${recommendation.bookId}`);
        }
    };

    let author;
    if (recommendation && recommendation.author) {
        if (Array.isArray(recommendation.author)) {
            author = recommendation.author.join(", ");
        } else {
            author = recommendation.author;
        }
    } else {
        author = "Unknown";
    }

    let coverid;
    if (recommendation && recommendation.coverid) {
        coverid = recommendation.coverid;
    } else {
        coverid = "/placeholder.png";
    }

    let genre: string[];
    if (recommendation && recommendation.genre) {
        if (Array.isArray(recommendation.genre)) {
            genre = recommendation.genre;
        } else {
            genre = [recommendation.genre];
        }
    } else {
        genre = [];
    }
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

    // Get remaining recommendations count
    const remainingCount = getStoredRecommendations().length;

    return (
        <>
            <Hotbar />
            <Container maxWidth="md" sx={{ py: 6 }}>
                <Stack spacing={4} alignItems="center">
                    <Stack spacing={2} alignItems="center" textAlign="center">
                        <Typography variant="h3" fontWeight={700}>
                            Book Recommendation
                        </Typography>
                        <Typography variant="body1" color="text.secondary" maxWidth={500}>
                            Get personalized book recommendations based on your reading list's top genres and authors
                        </Typography>
                        {remainingCount > 0 && (
                            <Chip
                                label={`${remainingCount} recommendation${remainingCount !== 1 ? 's' : ''} remaining`}
                                color="primary"
                                size="small"
                            />
                        )}
                    </Stack>

                    {!recommendation && !loading && (
                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleGetRecommendation}
                            sx={{ px: 4, py: 1.5, fontSize: "1.1rem" }}
                        >
                            Get Recommendation
                        </Button>
                    )}

                    {loading && (
                        <Box sx={{ py: 4 }}>
                            <CircularProgress size={60} />
                            <Typography variant="body2" color="text.secondary" mt={2}>
                                Finding the perfect book for you...
                            </Typography>
                        </Box>
                    )}

                    {error && (
                        <Alert severity="error" sx={{ width: "100%" }}>
                            {error}
                        </Alert>
                    )}

                    {recommendation && !loading && (
                        <Card sx={{ width: "100%", maxWidth: 600 }}>
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={3} p={3}>
                                <Box sx={{ flexShrink: 0, width: { xs: "100%", sm: 200 } }}>
                                    <CardMedia
                                        component="img"
                                        image={coverid}
                                        alt={`${recommendation.title} cover`}
                                        sx={{
                                            width: "100%",
                                            aspectRatio: "3 / 4",
                                            objectFit: "cover",
                                            borderRadius: 1
                                        }}
                                        onError={(e) => ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")}
                                        referrerPolicy="no-referrer"
                                    />
                                </Box>

                                <Stack spacing={2} flex={1}>
                                    <Typography variant="h5" fontWeight={700}>
                                        {recommendation.title}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        by {author}
                                    </Typography>

                                    {genre.length > 0 && (
                                        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                                            {genre.map((g: string, idx: number) => (
                                                <Chip key={idx} label={g} size="small" />
                                            ))}
                                        </Stack>
                                    )}

                                    {recommendation.description && (
                                        <Typography variant="body2" color="text.secondary" sx={{
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            display: "-webkit-box",
                                            WebkitLineClamp: 4,
                                            WebkitBoxOrient: "vertical"
                                        }}>
                                            {recommendation.description}
                                        </Typography>
                                    )}

                                    <Stack direction="row" spacing={2} pt={2}>
                                        <Button
                                            variant="contained"
                                            onClick={handleViewBook}
                                            fullWidth
                                        >
                                            View Details
                                        </Button>
                                        <Button
                                            variant="outlined"
                                            onClick={handleGetRecommendation}
                                            fullWidth
                                        >
                                            Get Another
                                        </Button>
                                    </Stack>
                                </Stack>
                            </Stack>
                        </Card>
                    )}
                </Stack>
            </Container>
            <WatsonButton />
        </>
    );
}