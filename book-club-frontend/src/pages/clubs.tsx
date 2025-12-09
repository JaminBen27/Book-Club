import React, { useState, useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import WatsonButton from "@/components/watson-button";

import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    CircularProgress,
    Box,
    CardMedia,
    Chip,
} from "@mui/material";
import Hotbar from "@/components/hotbar";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Storage key prefix for club recommendations
const CLUB_RECOMMENDATIONS_PREFIX = 'clubRecommendations_';

function getStoredClubRecommendations(clubName: string): Book[] {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(CLUB_RECOMMENDATIONS_PREFIX + clubName);
    if (!stored) return [];

    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

function storeClubRecommendations(clubName: string, recommendations: Book[]) {
    if (typeof window === "undefined") return;
    localStorage.setItem(CLUB_RECOMMENDATIONS_PREFIX + clubName, JSON.stringify(recommendations));
}

function popClubRecommendation(clubName: string): Book | null {
    const recommendations = getStoredClubRecommendations(clubName);
    if (recommendations.length === 0) return null;

    const [first, ...rest] = recommendations;
    storeClubRecommendations(clubName, rest);
    return first;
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

interface Book {
    bookId: string;
    title: string;
    author: string | string[];
    description: string;
    coverid?: string | null;
    url?: string; // Google Books cover image URL
    genre: string | string[];
    id?: number; // Database ID
    username?: string; // Username who added it
}


async function getRecommendation(books: any[]): Promise<Book[]> {
    const requestBody = {
        books: books.map(b => ({
            author: typeof b.author === 'string' ? b.author.split(', ') : b.author,
            genre: typeof b.genre === 'string' ? b.genre.split(', ') : b.genre
        }))
    };

    console.log("🔍 Sending request to recommendation API:", requestBody);

    const response = await fetch(`${API_BASE_URL}/recommendation/suggest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
        throw new Error('Failed to get recommendation');
    }

    const data = await response.json();
    console.log("🔍 Raw API Response:", data);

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

export default function Club() {
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const [username, setUsername] = useState<string | null>(null);
    const router = useRouter();

    // Recommendation dialog state
    const [recommendationDialog, setRecommendationDialog] = useState(false);
    const [loadingRecommendation, setLoadingRecommendation] = useState(false);
    const [recommendation, setRecommendation] = useState<Book | null>(null);
    const [recommendationError, setRecommendationError] = useState<string | null>(null);
    const [selectedClubName, setSelectedClubName] = useState<string>("");

    console.log("Clubs page rendering, username:", username, "clubs:", clubs);

    // Load username from localStorage (client-side only)
    useEffect(() => {
        const storedUsername = localStorage.getItem("username");
        if (storedUsername) {
            setUsername(storedUsername);
        }
    }, []);

    // Fetch clubs once username is available
    useEffect(() => {
        if (!username) return; // don't fetch until username is ready
        console.log("this is the username" + username);

        const fetchUserClubs = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/groupLog/user/${username}`);

                // Check if response is ok and has content
                if (!res.ok) {
                    console.error(`Failed to fetch group logs: ${res.status} ${res.statusText}`);
                    return;
                }

                const text = await res.text();
                if (!text.trim()) {
                    console.log("No group logs found for user");
                    setClubs([]);
                    return;
                }

                const groupLogs: GroupLog[] = JSON.parse(text);
                console.log("Group logs found:", groupLogs);

                const clubFetches = groupLogs.map(async (log) => {
                    try {
                        const clubRes = await fetch(`${API_BASE_URL}/api/bookClubs/${log.groupId}`);
                        if (!clubRes.ok) {
                            console.error(`Failed to fetch club ${log.groupId}: ${clubRes.status} ${clubRes.statusText}`);
                            return null;
                        }
                        const clubText = await clubRes.text();
                        if (!clubText.trim()) {
                            console.error(`Empty response for club ${log.groupId}`);
                            return null;
                        }
                        return JSON.parse(clubText);
                    } catch (err) {
                        console.error(`Error parsing club ${log.groupId}:`, err);
                        return null;
                    }
                });

                const clubData = await Promise.all(clubFetches);
                console.log("Raw club data:", clubData);
                // Filter out null values (failed fetches)
                const validClubs = clubData.filter(club => club !== null);
                console.log("Valid clubs:", validClubs);
                setClubs(validClubs);
            } catch (err) {
                console.error("Error loading user's clubs", err);
            }
        };

        fetchUserClubs();
    }, [username]);

    const handleViewReadList = (groupName: string) => {
        // Navigate to readList page with the group name as username parameter
        router.push({
            pathname: '/readList',
            query: { username: groupName }
        });
    };

    const handleGetRecommendation = async (groupName: string) => {
        setSelectedClubName(groupName);
        setRecommendationDialog(true);
        setLoadingRecommendation(true);
        setRecommendationError(null);
        setRecommendation(null);

        try {
            // Check if we have stored recommendations for this club
            let storedRecommendations = getStoredClubRecommendations(groupName);

            // If no stored recommendations, fetch from backend
            if (storedRecommendations.length === 0) {
                console.log("📚 No stored recommendations, fetching from API...");

                // Get club's reading list
                const books = await getReadList(groupName);
                console.log("📚 Club's reading list:", books);

                if (!books || books.length === 0) {
                    setRecommendationError("This club needs to add books to their reading list first!");
                    setLoadingRecommendation(false);
                    return;
                }

                // Fetch recommendations from backend
                const fetchedRecommendations = await getRecommendation(books);
                console.log("📚 Fetched recommendations:", fetchedRecommendations);

                // Store all recommendations
                storedRecommendations = fetchedRecommendations;
                storeClubRecommendations(groupName, storedRecommendations);
            } else {
                console.log(`📚 Using stored recommendations (${storedRecommendations.length} remaining)`);
            }

            // Pop the first recommendation
            const nextRecommendation = popClubRecommendation(groupName);

            if (nextRecommendation) {
                console.log("📚 Showing recommendation:", nextRecommendation);
                setRecommendation(nextRecommendation);
            } else {
                setRecommendationError("No recommendations available. Please try again.");
            }
        } catch (err) {
            console.error("Error getting recommendation:", err);
            setRecommendationError("Failed to get recommendation. Please try again.");
        } finally {
            setLoadingRecommendation(false);
        }
    };
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

    const handleViewBook = () => {
        if (recommendation) {
            sessionStorage.setItem("selectedBook", JSON.stringify(recommendation));
            router.push(`/book/${recommendation.bookId}`);
        }
    };

    const handleCloseDialog = () => {
        setRecommendationDialog(false);
        setRecommendation(null);
        setRecommendationError(null);
        setSelectedClubName("");
    };

    // Helper functions for recommendation display
    const getAuthor = (book: Book | null) => {
        if (!book || !book.author) return "Unknown";
        if (Array.isArray(book.author)) {
            return book.author.join(", ");
        }
        return book.author;
    };

    const getCoverUrl = (book: Book | null) => {
        if (!book) return "/placeholder.png";

        // Check for coverid field (from recommendation API)
        if (book.coverid) {
            return book.coverid;
        }

        // Fallback to url field (from reading list)
        if (book.url) {
            return book.url;
        }

        return "/placeholder.png";
    };

    const getGenres = (book: Book | null): string[] => {
        if (!book || !book.genre) return [];
        if (Array.isArray(book.genre)) {
            return book.genre;
        }
        return [book.genre];
    };

    // Get remaining recommendations count for current club
    const remainingCount = selectedClubName ? getStoredClubRecommendations(selectedClubName).length : 0;

    console.log("About to render clubs page");

    return (
        <>
            <Head>
                <title>Clubs</title>
            </Head>

            <main>
                <Hotbar />
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h3" align="center">
                                Club
                            </Typography>
                            <Stack direction="row" spacing={3} justifyContent="center">
                                <Link href="/createClub">
                                    <Button variant="text" color="info">
                                        Create a Club
                                    </Button>
                                </Link>
                                <Link href="/search_club">
                                    <Button variant="text" color="info">
                                        Find a Club
                                    </Button>
                                </Link>
                                <Link href="/Invitations">
                                    <Button variant="text" color="info">
                                        Invitations
                                    </Button>
                                </Link>
                            </Stack>
                        </CardContent>
                    </Card>


                    {/* Club data table */}
                    <Card sx={{ width: 1000 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h5" align="center" sx={{ marginBottom: 2 }}>
                                My Book Clubs
                            </Typography>
                            <TableContainer component={Paper}>
                                <Table sx={{ minWidth: 850 }} aria-label="clubs table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center">Group Name</TableCell>
                                            <TableCell align="center">Owner Name</TableCell>
                                            <TableCell align="center">Description</TableCell>
                                            <TableCell align="center">Schedule</TableCell>
                                            <TableCell align="center">Location</TableCell>
                                            <TableCell align="center">Public or Private</TableCell>
                                            <TableCell align="center">Read List</TableCell>
                                            <TableCell align="center">Recommendation</TableCell>
                                            <TableCell align="center">Details</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {clubs.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={9} align="center">
                                                    <Typography variant="body2" color="text.secondary">
                                                        No clubs available yet.
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        ) : (
                                            clubs.map((club) => (
                                                <TableRow key={club.id}>
                                                    <TableCell align="center">{club.name}</TableCell>
                                                    <TableCell align="center">{club.ownerName || 'N/A'}</TableCell>
                                                    <TableCell align="center">{club.description}</TableCell>
                                                    <TableCell align="center">{club.meetingSchedule}</TableCell>
                                                    <TableCell align="center">{club.location}</TableCell>
                                                    <TableCell align="center">
                                                        {club.isPrivate ? 'Private' : 'Public'}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Button
                                                            variant="contained"
                                                            color="primary"
                                                            size="small"
                                                            onClick={() => handleViewReadList(club.name)}
                                                        >
                                                            View List
                                                        </Button>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Button
                                                            variant="contained"
                                                            color="secondary"
                                                            size="small"
                                                            onClick={() => handleGetRecommendation(club.name)}
                                                        >
                                                            Get Rec
                                                        </Button>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Button
                                                            variant="outlined"
                                                            color="info"
                                                            size="small"
                                                            component={Link}
                                                            href={`/club/${club.id}`}
                                                        >
                                                            View Details
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Stack>

                {/* Recommendation Dialog */}
                <Dialog
                    open={recommendationDialog}
                    onClose={handleCloseDialog}
                    maxWidth="md"
                    fullWidth
                >
                    <DialogTitle>
                        <Stack spacing={1}>
                            <Typography variant="h6">
                                Book Recommendation for {selectedClubName}
                            </Typography>
                            {remainingCount > 0 && (
                                <Chip
                                    label={`${remainingCount} recommendation${remainingCount !== 1 ? 's' : ''} remaining`}
                                    color="primary"
                                    size="small"
                                    sx={{ width: 'fit-content' }}
                                />
                            )}
                        </Stack>
                    </DialogTitle>
                    <DialogContent>
                        {loadingRecommendation && (
                            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
                                <CircularProgress size={60} />
                                <Typography variant="body2" color="text.secondary" mt={2}>
                                    Finding the perfect book...
                                </Typography>
                            </Box>
                        )}

                        {recommendationError && (
                            <Box sx={{ py: 2 }}>
                                <Typography color="error" align="center">
                                    {recommendationError}
                                </Typography>
                            </Box>
                        )}

                        {recommendation && !loadingRecommendation && (
                            <Stack direction={{ xs: "column", sm: "row" }} spacing={3} py={2}>
                                <Box sx={{ flexShrink: 0, width: { xs: "100%", sm: 200 } }}>
                                    <CardMedia
                                        component="img"
                                        image={getCoverUrl(recommendation)}
                                        alt={`${recommendation.title || 'Book'} cover`}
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
                                        {recommendation.title || "Unknown Title"}
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary">
                                        by {getAuthor(recommendation)}
                                    </Typography>

                                    {getGenres(recommendation).length > 0 && (
                                        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                                            {getGenres(recommendation).map((g: string, idx: number) => (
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
                                </Stack>
                            </Stack>
                        )}
                    </DialogContent>
                    <DialogActions>
                        {recommendation && !loadingRecommendation && (
                            <>
                                <Button onClick={() => handleGetRecommendation(selectedClubName)}>
                                    Get Another
                                </Button>
                                <Button onClick={handleViewBook} variant="contained">
                                    View Details
                                </Button>
                            </>
                        )}
                        <Button onClick={handleCloseDialog}>
                            Close
                        </Button>
                    </DialogActions>
                </Dialog>
            </main>
            <WatsonButton />
        </>
    );
}