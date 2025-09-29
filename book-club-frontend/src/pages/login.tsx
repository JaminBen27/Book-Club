import React, { useState } from "react";
import Head from "next/head";
import {
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {createUser} from "@/services/loginService";
import Link from "next/link";
import {router} from "next/client";

export default function Login() {
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        alert("Form submitted");

        try {
            const user = await createUser({username, password});
            console.log("created User:", user);
            router.push({
                pathname: "/home",
                query: { username }});

        } catch (err) {
            console.error(err);
        }
    }

    return (
        <>
            <Head>
                <title>Log In</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Link href="/">
                        <Button variant="text" color="info">
                            Start Page
                        </Button>
                    </Link>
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

                                <Button variant="text" color="info" fullWidth>
                                    Create an Account
                                </Button>

                            </Stack>
                            
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>
    );
}