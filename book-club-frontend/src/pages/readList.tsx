import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Hotbar from "@/components/hotbar";
import BookCard from "@/components/book-card";
import WatsonButton from "@/components/watson-button";
import {
    Grid,
    Box,
    CircularProgress,
    Typography,
    Button
} from "@mui/material";
import * as React from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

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

function LoadingSpinner() {
    return (
        <Box sx={{ minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <CircularProgress />
        </Box>
    )
}

export default function SearchResults() {
    const router = useRouter();
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [displayUsername, setDisplayUsername] = useState<string>("");

    useEffect(() => {
        // Wait for router to be ready
        if (!router.isReady) return;

        const fetchResults = async () => {
            // Check query parameter first than use localStorage
            const queryUsername = router.query.username as string | undefined;
            const localUsername = localStorage.getItem("username");
            const username = queryUsername || localUsername;

            if (!username) {
                setLoading(false);
                return;
            }

            setDisplayUsername(username);

            try {
                const response = await getReadList(username);
                if (response.status === 200) setBooks(response.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [router.isReady, router.query.username]);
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
            <Hotbar />
            {loading ? (
                <LoadingSpinner />
            ) : (
                <Box sx={{ px: 3, py: 2 }}>
                    {displayUsername && (
                        <Typography variant="h4" sx={{ mb: 3, textAlign: "center" }}>
                            {router.query.username ? `${displayUsername}'s Reading List` : "My Reading List"}
                        </Typography>
                    )}
                    <Button variant="outlined" onClick={() => router.back()}>Back</Button>
                    {books.length === 0 ? (
                        <Box sx={{ textAlign: "center", mt: 4 }}>
                            <Typography variant="body1" color="text.secondary">
                                No books in this reading list yet.
                            </Typography>
                        </Box>
                    ) : (
                        <Grid container spacing={2}>
                            {books.map((b) => (
                                <Grid key={b.bookId}>
                                    <BookCard
                                        title={b.title}
                                        author={Array.isArray(b.author) ? b.author : b.author}
                                        coverurl={b.url ?? undefined}
                                        onClick={() => {
                                            sessionStorage.setItem("selectedBook", JSON.stringify(b));
                                            router.push(`/book/${b.bookId}`);
                                        }}
                                    />
                                </Grid>
                            ))}
                        </Grid>
                    )}
                </Box>
            )}
            <WatsonButton />
        </>
    );
}