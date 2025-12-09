import React, {useEffect, useState} from "react";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Container,
    Box,
    Chip,
    Grid
} from "@mui/material";
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import { addToCounter } from "@/utils/slices/sampleSlice";
import { useAppDispatch, useAppSelector } from "@/utils/redux";
import Hotbar from "@/components/hotbar";
import {useRouter} from "next/router";
import BookCard from "@/components/book-card";
import WatsonButton from "@/components/watson-button";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export async function getReadList(username: string | null) {
    if (!username) return { status: 400, data: [] };

    const url = `${API_BASE_URL}/book/getBooks?username=${username}`;
    const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) throw new Error(`Error making request: ${response.status}`);

    const data = await response.json();
    return { status: response.status, data };
}

interface Book {
    bookId: string;
    title: string;
    author: string;
    description: string;
    url?: string | null;
    genre: string;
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

export default function HomePage() {
    const [username, setUsername] = useState("");
    const [firstName, setFirstName] = useState("");
    const [books, setBooks] = useState<Book[]>([]);
    const [loadingBooks, setLoadingBooks] = useState(true);
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const router = useRouter();

    useEffect(() => {
        const storedUsername = localStorage.getItem("username");
        const storedFirstName = localStorage.getItem("firstName");
        console.log(storedFirstName);
        if (storedUsername != null && storedUsername.length> 1) {
            setFirstName(storedUsername);
            console.log(storedUsername);
        }
        if (storedFirstName !=null && storedFirstName.length > 1) {
            setFirstName(storedFirstName);
        }

    }, []);

    //-------------------------- READING LIST ----------------------------------------
    useEffect(() => {
        const fetchResults = async () => {
            const storedUsername = localStorage.getItem("username");
            if (!storedUsername) {
                setLoadingBooks(false);
                return;
            }

            try {
                const response = await getReadList(storedUsername);
                if (response.status === 200) {
                    setBooks(response.data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoadingBooks(false);
            }
        };

        fetchResults();
    }, []);

    const handleLogout = ()=> {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.clear();
        router.push("/login");
    }

    const readingListPreview = books.slice(0, 2); // show just a few on the home page


    // ------------------------------ CLUBS -----------------------------------
    useEffect(() => {
        const username = localStorage.getItem("username");
        if (!username) {
            console.log("no username");
            return;
        } // don't fetch until username is ready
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

    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

    return (
        <>
            <Head>
                <title>Home Page</title>
            </Head>

            <main>
                <Hotbar />

                <Stack sx={{ paddingTop: 2 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h3" align="center">
                                Welcome, {firstName}!
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                Continue where you left off.
                            </Typography>
                        </CardContent>
                    </Card>

                    <Container maxWidth="lg">
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: { xs: "column", md: "row" },
                                gap: 3,
                                alignItems: "stretch",
                                mt: 2,
                            }}
                        >
                            {/* Left: Reading list preview */}
                            <Box sx={{ flex: 1 }}>
                                <Card elevation={3} sx={{ height: "100%" }}>
                                    <CardContent>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            sx={{ mb: 2 }}
                                        >
                                            <Typography variant="h6">
                                                Your Reading List
                                            </Typography>
                                            <Link href="/readList" style={{ textDecoration: "none" }}>
                                                <Button size="small" variant="text">
                                                    View all
                                                </Button>
                                            </Link>
                                            </Stack>

                                            {loadingBooks ? (
                                                <Typography variant="body2" color="text.secondary">
                                                    Loading your books...
                                                </Typography>
                                            ) : readingListPreview.length === 0 ? (
                                                <Typography variant="body2" color="text.secondary">
                                                    You don&apos;t have any books yet. Start adding some!
                                                </Typography>
                                            ) : (
                                                <Grid container spacing={2}>
                                                    {readingListPreview.map((b) => (
                                                        <Grid key={b.bookId}>
                                                            <BookCard
                                                                title={b.title}
                                                                author={b.author}
                                                                coverurl={b.url}
                                                                onClick={() => {
                                                                    sessionStorage.setItem(
                                                                        "selectedBook",
                                                                        JSON.stringify(b)
                                                                    );
                                                                    router.push(`/book/${b.bookId}`);
                                                                }}
                                                            />
                                                        </Grid>
                                                    ))}
                                                </Grid>
                                            )}
                                    </CardContent>
                                </Card>
                            </Box>

                            {/* Right: Clubs summary */}
                            <Box sx={{ flex: 1 }}>
                                <Card elevation={3} sx={{ height: "100%" }}>
                                    <CardContent>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            sx={{ mb: 2 }}
                                        >
                                            <Typography variant="h6">
                                                Your Clubs
                                            </Typography>
                                            <Button
                                                size="small"
                                                variant="text"
                                                onClick={() => router.push("/clubs")}
                                            >
                                                View all
                                            </Button>
                                        </Stack>

                                        {clubs.length === 0 ? (
                                            <Typography variant="body2" color="text.secondary">
                                                You&apos;re not in any clubs yet.
                                            </Typography>
                                        ) : (
                                            <Stack spacing={2}>
                                                {clubs.slice(0, 3).map((club) => (
                                                    <Card
                                                        key={club.id}
                                                        variant="outlined"
                                                        sx={{ width: "100%" }}
                                                    >
                                                        <CardContent>
                                                            <Typography variant="subtitle1" fontWeight={600}>
                                                                {club.name}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                Schedule: {club.meetingSchedule || "TBD"}
                                                            </Typography>
                                                            <Typography variant="body2" color="text.secondary">
                                                                Location: {club.location || "TBD"}
                                                            </Typography>
                                                            <Stack
                                                                direction="row"
                                                                justifyContent="flex-end"
                                                                sx={{ mt: 1 }}
                                                            >
                                                                <Button
                                                                    variant="outlined"
                                                                    size="small"
                                                                    component={Link}
                                                                    href={`/club/${club.id}`}
                                                                >
                                                                    Details
                                                                </Button>
                                                            </Stack>
                                                        </CardContent>
                                                    </Card>
                                                ))}
                                            </Stack>
                                        )}

                                        <Box sx={{ mt: 2 }}>
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() => router.push("/clubs")}
                                                fullWidth
                                            >
                                                + Join / Create a Club
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Box>
                        </Box>
                    </Container>
                    <Stack alignItems="center" gap={2} sx={{ paddingTop: 2, flex: 1 }}>
                        <Card elevation={3} sx={{ height: "100%" }}>
                            <CardContent>
                                <Stack spacing={2} sx={{alignItems: "center"}}>
                                    <Typography variant="h6">
                                        Try Watson
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        Your AI detective built to help you along your literary journey.
                                    </Typography>
                                    <Link href="/watson">
                                        <Button variant="contained" color="success">
                                            Ask Watson
                                        </Button>
                                    </Link>
                                </Stack>
                                
                            </CardContent>
                        </Card>
                    </Stack>
                    <Box 
                        component="footer"
                        sx={{
                            width: "100%",
                            py: 2,
                            textAlign: "center",
                            borderTop: "1px solid #e0e0e0",
                            mt: 4
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            © Sherlock Homies
                        </Typography>
                    </Box>
                    
                </Stack>
            </main>
            <WatsonButton />
        </>
    );
}
