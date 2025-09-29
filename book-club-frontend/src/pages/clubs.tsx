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

export default function Club() {

    return (
        <>
            <Head>
                <title>Clubs</title>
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
                                Club
                            </Typography>
                            <Typography variant="body1" color="text.secondary" align="center">
                                this is where clubs will be.
                            </Typography>
                        </CardContent>
                    </Card>

                    <Stack direction="row" spacing={2} justifyContent="center">
                        <Link href="/createclub">
                            <Button variant="text" color="info">
                                Create a Club
                            </Button>
                        </Link>
                        <Button variant="text" color="info">
                            Find a Club
                        </Button>
                    </Stack>
                    
                    {/* Empty table for future club data */}
                    <Card sx={{ width: 800 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h5" align="center" sx={{ marginBottom: 2 }}>
                                My Book Club
                            </Typography>
                            <TableContainer component={Paper}>
                                <Table sx={{ minWidth: 650 }} aria-label="clubs table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="right">Title</TableCell>
                                            <TableCell align="right">Author</TableCell>
                                            <TableCell align="right">Date</TableCell>
                                            <TableCell align="right">Rating</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell colSpan={4} align="center">
                                                <Typography variant="body2" color="text.secondary">
                                                    No clubs available yet.
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Stack>
            </main>
        </>
    );
}