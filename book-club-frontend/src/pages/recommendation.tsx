import { useState } from "react";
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

async function getRecommendation(books: any[]) {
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
        throw new Error('Failed to get recommendation');
    }

    return await response.json();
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
            // Get user's reading list
            if (typeof window === "undefined") return;
            const username = localStorage.getItem("username");
            const books = await getReadList(username);

            if (!books || books.length === 0) {
                setError("You need to add books to your reading list first!");
                setLoading(false);
                return;
            }

            // Get recommendation based on reading list
            const recommended = await getRecommendation(books);
            setRecommendation(recommended);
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
                            Get a personalized book recommendation based on your reading list's most popular genre
                        </Typography>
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
        </>
    );
}