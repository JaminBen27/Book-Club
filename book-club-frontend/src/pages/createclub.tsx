import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import {
    Button,
    Card,
    CardContent,
    Stack,
    TextField,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
  } from "@mui/material";

export default function CreateClub() {

    return (
        <>
            <Head>
                <title>Create a Book Club</title>
            </Head>

            <main>
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h5" align="center">
                                Create a Book Club
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                this is where you can create a book club.
                            </Typography>
                        </CardContent>
                    </Card>

                    <Stack direction="row" spacing={2} justifyContent="center">
                        <Link href="/clubs">    
                            <Button variant="text" color="info">
                                Cancel
                            </Button>
                        </Link>
                    </Stack>
                </Stack>
            </main>
        </>
    );
}