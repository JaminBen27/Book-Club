import React, { useState } from "react";
import { useRouter } from "next/router";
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
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export default function CreateAccount() {
    console.log(API_BASE_URL);
    console.log("Public API:");
    console.log(process.env.NEXT_PUBLIC_API_URL);
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        // Validate passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch("http://35.239.174.10:8080/users/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                alert(`Registration failed: ${response.status}`);
                return;
            }

            const data = await response.json();
            alert(`Account created for ${data.username || username}`);
            router.push("/login");
        }
        catch (error) {
            console.error("Error during registration:", error);
            alert("An error occurred. Please try again later.");
        }
    }

    return (
        <>
            <Head>
                <title>Create Account</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Stack alignItems="center" spacing={4} component="form" onSubmit={handleSubmit}>

                                <Typography variant="h3" align="center">
                                    Word Up
                                </Typography>
                                <Typography variant="h5" align="center">
                                    Create Account
                                </Typography>

                                <TextField
                                    label="Username"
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
                                <TextField
                                    label="Confirm Password"
                                    type="password"
                                    name="confirmPassword"
                                    required
                                    fullWidth
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <Button type="submit" variant="contained" color="primary" fullWidth>
                                    Create New Account
                                </Button>

                                <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 0.5, alignItems: "center" }}>
                                    <Typography variant="h6" sx={{ fontSize: 12 }}>
                                        Already have an account?
                                    </Typography>
                                    <Link href="/login">
                                        <Button variant="text" color="info" fullWidth>
                                            Log In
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