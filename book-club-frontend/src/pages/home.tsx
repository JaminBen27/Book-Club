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
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import { addToCounter } from "@/utils/slices/sampleSlice";
import { useAppDispatch, useAppSelector } from "@/utils/redux";
import Hotbar from "@/components/hotbar";
import {router} from "next/client";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export default function HomePage() {
    // Global state
    const count = useAppSelector((state) => state.sample.count);
    const dispatch = useAppDispatch();

    // Local state
    const [textValue, setTextValue] = useState("");

    // Callback functions
    const onButtonPress = () => {
        alert("You pressed a button!");
    };

    const onOtherButtonPress = () => {
        alert(`The text field says this: ${textValue}`);
    };

    const incrementCounter = () => {
        dispatch(addToCounter(1));
    };

    const decrementCounter = () => {
        dispatch(addToCounter(-1));
    };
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

                        <Link href="/clubs">
                            <Button variant="contained" color="success">
                                Clubs
                            </Button>
                        </Link>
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
