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
    const [firstName, setFirstName] = useState("");
    const router = useRouter();

    useEffect(() => {
        const storedUsername = localStorage.getItem("username");
        const storedFirstName = localStorage.getItem("firstName");
        if (storedUsername) {
            setUsername(storedUsername);
        }
        if (storedFirstName) {
            setFirstName(storedFirstName);
        }
    }, []);
    const handleLogout = ()=> {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        router.push("/login");
    }
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);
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
                                Welcome, {firstName}!
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                Continue where you left off.
                            </Typography>
                        </CardContent>
                    </Card>
                    <Stack alignItems="center" gap={2} sx={{ paddingTop: 15 }}>

                        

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
                                Reading List
                            </Button>
                        </Link>
                        <Link href="/recommendation">
                            <Button variant="contained" color="success">
                                Recommendation
                            </Button>
                        </Link>

                        <Link href="/friend">
                            <Button variant="contained" color="success">
                                Friends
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
