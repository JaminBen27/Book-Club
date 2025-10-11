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
import {addUser} from "@/services/loginService";
import Link from "next/link";

export default function CreateAccount() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
   
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
   
        try {
            const response = await addUser({username, password});

            if (response.status == 200) {
                alert(`Account created for ${response.username}`);

                router.push("/login");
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
                                <TextField
                                    label="Confirm Password"
                                    type="password"
                                    name="confirm password"
                                    required
                                    fullWidth
                                    value = {password}
                                    onChange={(e) => setPassword(e.target.value)}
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