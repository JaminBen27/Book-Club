import React, { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
  } from "@mui/material";

export default function Profile() {

    return (
        <>
            <Head>
                <title>Profile</title>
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
                            <Typography variant="h3" align="center">
                                Profile
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                this is where profile will be.
                            </Typography>
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>
    );
}