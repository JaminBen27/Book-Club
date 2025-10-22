import React, { useState } from "react";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Box
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

// Helper function at the top of the file
async function loginUser(username: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/users/authenticate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`);
    }

    return response.json();
}
export default function Login() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        try {
            const data = await loginUser(username, password);

            // Store the JWT token in localStorage
            if (typeof window !== 'undefined') {
                localStorage.setItem('token', data.token);
                localStorage.setItem('username', username);

                alert(`Welcome ${username}`);

                // Check if there's a redirect path saved
                const redirectPath = localStorage.getItem('redirectAfterLogin');

                if (redirectPath) {
                    localStorage.removeItem('redirectAfterLogin');
                    await router.push(redirectPath);
                } else {
                    router.push("/home");
                }
            }
        }
        catch (error) {
            console.error("Error during login:", error);
            alert("An error occurred. Please try again later.");
        }
    }

    return (
        <>
            <Head>
                <title>Log In</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Stack alignItems="center" spacing={5} component="form" onSubmit={handleSubmit}>

                                <Typography variant="h3" align="center">
                                    Word Up "Hello World"
                                </Typography>
                                <Typography variant="h5" align="center">
                                    Login
                                </Typography>

                                <TextField
                                    label="username"
                                    type="username"
                                    name="username"
                                    required
                                    fullWidth
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />

                                <TextField
                                    label="Password"
                                    type="password"
                                    name="password"
                                    required
                                    fullWidth
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <Button type="submit" variant="contained" color="primary" fullWidth>
                                    Submit
                                </Button>

                                <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 0.5, alignItems: "center" }}>
                                    <Typography variant="h6" sx={{ fontSize: 12 }}>
                                        Are you new?
                                    </Typography>
                                    <Link href="/create-account">
                                        <Button variant="text" color="info" fullWidth>
                                            Create New Account
                                        </Button>
                                    </Link>
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>
    );
}