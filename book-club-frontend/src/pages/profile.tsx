import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Container,
    Grid,
    Avatar,
    Box,
    Chip,
    Divider
} from "@mui/material";
import Hotbar from "@/components/hotbar";
import BookCard from "@/components/book-card";
import Link from "next/link";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

const MOCK_USER = {
    name: "Firstname Lastname",
    email: "firstname.lastname@email.com",
    url: "/placeholder.png"
}

const MOCK_GROUPS = [
    { id: "g1", name: "Group 1" }
]

const MOCK_BOOKS = [
    {
        key: "11481354-M",
        title: "Dune",
        author: "Frank Herbert",
        coverurl: "https://covers.openlibrary.org/b/id/11481354-M.jpg"
    }
]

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
    key: string;
    title: string;
    author: string;
    url?: string | null;
}

const getID = (key: string) => key.trim().replace(/\/+$/, "").split("/").pop()!;

export default function Profile() {
    const user = MOCK_USER;
    const groups = MOCK_GROUPS;
    //const books = MOCK_BOOKS;

    const [username, setUsername] = useState<String | null>(null);
    const [firstName, setFirstName] = useState<String | null>(null);
    const [lastName, setLastName] = useState<String | null>(null);
    const [bio, setBio] = useState<string | null>(null);

    useEffect(() => {
        setUsername(localStorage.getItem("username"));
        setFirstName(localStorage.getItem("firstName"));
        setLastName(localStorage.getItem("lastName"));
        setBio(localStorage.getItem("bio"));
    }, [])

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
            <Head>
                <title>Profile</title>
            </Head>
            <Hotbar />
            <Container maxWidth="lg" sx={{ py: 4}}>
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Grid container spacing={3} alignItems="center">
                            <Grid>
                                <Avatar
                                    src={user.url}
                                    alt={user.name}
                                    sx={{ width: 96, height: 96 }}
                                />
                            </Grid>
                            <Grid>
                                <Stack spacing={0.5}>
                                    <Typography variant="h5" fontWeight={800}>
                                        {firstName} {lastName}
                                    </Typography>
                                    <Typography variant="body1" color="secondary">
                                        {username}
                                    </Typography>
                                </Stack>
                            </Grid>
                            <Grid>
                            <Link href="/edit-profile" style={{ textDecoration: "none" }}>
                                <Button variant="outlined">Edit Profile</Button>
                            </Link>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Grid>
                            <Stack spacing={0.5}>
                                <Typography variant="h6" sx={{ minWidth: 120 }}>
                                    Bio
                                </Typography>
                                {bio && (
                                    <Typography variant="body2" color="text.secondary">
                                        {bio}
                                    </Typography>
                                )}
                            </Stack>
                        </Grid>
                    </CardContent>
                    
                </Card>

                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Stack 
                            direction={{ xs: "column", sm: "row" }}
                            alignItems={{ xs: "flex-start", sm: "center" }}
                            spacing={1.5}
                        >
                            <Typography variant="h6" sx={{ minWidth: 120 }}>
                                Clubs
                            </Typography>
                            <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                                {groups.map((g) => (
                                    <Chip key={g.id} label={g.name} variant="outlined" />
                                ))}
                                <Chip label="+ Join/Create" color="primary" variant="outlined" />
                            </Box>
                        </Stack>
                    </CardContent>
                </Card>

                <Divider sx={{ my: 3 }} />

                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="h6">Reading List</Typography>
                    <Button size="small" variant="text">Manage List</Button>
                </Stack>
                <Grid container spacing={2}>
                    {books.map((b) => (
                        <Grid key={b.key}>
                            <BookCard
                                title={b.title}
                                author={b.author}
                                coverurl={b.url}
                                onClick={() => {
                                    //sessionStorage.setItem("selectedBook", JSON.stringify(b)); // This is caching I think???
                                    router.push(`/book/${getID(b.key)}`);
                                }}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </>
    );
}