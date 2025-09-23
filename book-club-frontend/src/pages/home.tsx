import React, { useState } from "react";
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
    const { username } = router.query;
    return (
        <>
            <Head>
                <title>Profile</title>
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
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>
    );
}