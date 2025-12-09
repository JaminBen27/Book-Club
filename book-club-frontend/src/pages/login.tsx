import React, { useState, useEffect } from "react";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Box,
    Snackbar,
    Alert
} from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/router";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

async function loginUser(username: string, password: string) {
    try {
        const response = await fetch(`${API_BASE_URL}/users/authenticate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
            let errorMessage = 'Invalid username or password';
            try {
                const errorData = await response.json();
                errorMessage = errorData.message || errorMessage;
            } catch (e) {
                // If parsing JSON fails, use default message
            }
            return { success: false, error: errorMessage };
        }

        const data = await response.json();
        return { success: true, data };
    } catch (error) {
        return { success: false, error: 'Network error. Please check your connection.' };
    }
}

export default function Login() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("error");

    // Demo autofill hook
    useDemoAutofill(setUsername, setPassword);

    const showSnackbar = (message: string, severity: "success" | "error" = "error") => {
        setSnackbarMessage(message);
        setSnackbarSeverity(severity);
        setSnackbarOpen(true);
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const result = await loginUser(username, password);

        if (!result.success) {
            showSnackbar(result.error || "Login failed. Please try again.", "error");
            return;
        }

        if (typeof window !== 'undefined') {
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('username', username);

            showSnackbar(`Welcome ${username}!`, "success");

            setTimeout(() => {
                const redirectPath = localStorage.getItem('redirectAfterLogin');

                if (redirectPath) {
                    localStorage.removeItem('redirectAfterLogin');
                    router.push(redirectPath);
                } else {
                    router.push("/home");
                }
            }, 1000);
        }
    };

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
                                    Word Up
                                </Typography>
                                <Typography variant="h5" align="center">
                                    Login
                                </Typography>

                                <TextField
                                    label="username"
                                    type="text"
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

                <Snackbar
                    open={snackbarOpen}
                    autoHideDuration={6000}
                    onClose={handleSnackbarClose}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={handleSnackbarClose}
                        severity={snackbarSeverity}
                        sx={{ width: '100%' }}
                    >
                        {snackbarMessage}
                    </Alert>
                </Snackbar>
            </main>
        </>
    );
}

export function useDemoAutofill(
    setUsername: (v: string) => void,
    setPassword: (v: string) => void,
    setConfirmPassword?: (v: string) => void
) {
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.shiftKey && e.key === "!") {
                e.preventDefault();
                setUsername("Benjamin");
                setPassword("Password1");

                if (setConfirmPassword) {
                    setConfirmPassword("Password1");
                }
            }
        };

        document.addEventListener("keydown", handler);
        return () => document.removeEventListener("keydown", handler);
    }, [setUsername, setPassword, setConfirmPassword]);
}