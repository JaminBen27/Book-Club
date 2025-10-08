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
import {loginUser} from "@/services/loginService";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Login() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        try {
            const response = await loginUser({username, password});

            if (response.status == 200) {
                alert(`Welcome ${response.username}`);

                router.push({
                    pathname: "/home",
                    query: { username: response.username }
                })
            } else {
                alert("Login failed, please try again.");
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
                                    Word Up
                                </Typography>
                                <Typography variant="h5" align="center">
                                    Login
                                </Typography>

                                <TextField
                                    label="Email"
                                    type="email"
                                    name="email"
                                    required
                                    fullWidth
                                    value = {username}
                                    onChange={(e) => setUsername(e.target.value)}
                                />

                                <TextField
                                    label="Password"
                                    type="password"
                                    name="password"
                                    required
                                    fullWidth
                                    value = {password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <Button type="submit" variant="contained" color="primary" fullWidth>
                                    submit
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