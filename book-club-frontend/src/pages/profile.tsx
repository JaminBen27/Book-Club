import React, { useState } from "react";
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

export default function Profile() {
    const user = MOCK_USER;
    const groups = MOCK_GROUPS;
    const books = MOCK_BOOKS;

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
                                        {user.name}
                                    </Typography>
                                    <Typography variant="body1" color="secondary">
                                        {user.email}
                                    </Typography>
                                </Stack>
                            </Grid>
                            <Grid>
                                <Stack direction="row" spacing={1}>
                                    <Button variant="outlined">Edit Profile</Button>
                                </Stack>
                            </Grid>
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
                                Groups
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
                                coverurl={b.coverurl}
                                // onClick{() => router.push()}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </>
    );
}