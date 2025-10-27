import React, {useEffect, useState} from "react";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import { addToCounter } from "@/utils/slices/sampleSlice";
import { useAppDispatch, useAppSelector } from "@/utils/redux";
import Hotbar from "@/components/hotbar";
import {useRouter} from "next/router";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export default function HomePage() {
    const [username, setUsername] = useState("");
    const router = useRouter();

    useEffect(() => {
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
    // Page content
    return (
        <>
            <Head>
                <title>Home Page</title>
            </Head>

            <main>
                <Hotbar />

                <Stack sx={{ paddingTop: 2 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h3" align="center">
                                Word Up
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                by the Sherlock Homies
                            </Typography>
                        </CardContent>
                    </Card>
                    <Stack alignItems="center" gap={2} sx={{ paddingTop: 15 }}>

                        {/* Here is a link to another page */}

                        <Button 
                            variant="contained" 
                            color="success"
                            onClick={() => {
                                console.log("Clubs button clicked");
                                window.location.href = "/clubs";
                            }}
                        >
                            Clubs
                        </Button>
                        <Link href="/readList">
                            <Button variant="contained" color="success">
                                readList
                            </Button>
                        </Link>
                        <Link href="/recommendation">
                            <Button variant="contained" color="success">
                                recommendation
                            </Button>
                        </Link>

                        <Button
                            variant="contained"
                            color="error"
                            onClick={handleLogout}
                            fullWidth
                            sx={{ mt: 2 }}
                        >
                            Logout
                        </Button>

                    </Stack>
                </Stack>
            </main>
        </>
    );
}
