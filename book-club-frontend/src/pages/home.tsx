import React, {useEffect, useState} from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {router} from "next/client";

export default function Home() {
    const [username, setUsername] = useState("");

    useEffect(() => {
        // Get username from localStorage when component mounts
        const storedUsername = localStorage.getItem("username");
        if (storedUsername) {
            setUsername(storedUsername);
        }
    }, []);
    const handleLogout = ()=> {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        router.push("/login");
    }
    return (
        <>
            <Head>
                <title>Home</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h3" align="center">
                                Home
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                Welcome {username}!
                            </Typography>
                            <Button
                                variant="contained"
                                color="error"
                                onClick={handleLogout}
                                fullWidth
                                sx={{ mt: 2 }}
                            >
                                Logout
                            </Button>
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>

    );
}