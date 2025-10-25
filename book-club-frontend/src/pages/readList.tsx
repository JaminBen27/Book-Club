import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Hotbar from "@/components/hotbar";
import BookCard from "@/components/book-card";
import { Grid, Box, CircularProgress } from "@mui/material";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function getReadList(username: string | null) {
    if (!username) return { status: 400, data: [] };

    const url = `http://localhost:8080/book/getBooks?username=${username}`;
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

    useEffect(() => {
        const fetchResults = async () => {
            const username = localStorage.getItem("username");
            if (!username) return;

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
    }, []);


    return (
        <>
            <Hotbar />
            {loading ? (
                <LoadingSpinner />
            ) : (
                <Box sx={{ px: 3, py: 2 }}>
                    <Grid container spacing={2}>
                        {books.map((b) => (
                            <Grid key={b.bookId}>
                                <BookCard
                                    title={b.title}
                                    author={Array.isArray(b.author) ? b.author : b.author}
                                    coverurl={b.url ?? undefined}

                                    // onClick={() => {
                                    //     sessionStorage.setItem("selectedBook", JSON.stringify(b));
                                    //     router.push(`/book/${b.bookId}`);
                                    // }}
                                />
                            </Grid>
                        ))}
                    </Grid>
                </Box>
            )}
        </>

    );
}