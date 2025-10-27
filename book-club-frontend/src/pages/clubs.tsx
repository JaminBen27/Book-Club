import React, { useState, useEffect } from "react";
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
import Hotbar from "@/components/hotbar";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface GroupLog {
    id: number;
    username: string;
    groupId: number;
}
  
interface BookClub {
    id: number;
    name: string;
    ownerName?: string;
    description: string;
    location: string;
    meetingSchedule: string;
}
export default function Club() {
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const [username, setUsername] = useState<string | null>(null);
    
    console.log("Clubs page rendering, username:", username, "clubs:", clubs);

// Load username from localStorage (client-side only)
    useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
        setUsername(storedUsername);
    }
    }, []); 

// Fetch clubs once username is available
    useEffect(() => {
    if (!username) return; // don't fetch until username is ready
    console.log("this is the username" + username);

    const fetchUserClubs = async () => {
        try {
        const res = await fetch(`http://localhost:8080/api/groupLog/user/${username}`);
        
        // Check if response is ok and has content
        if (!res.ok) {
            console.error(`Failed to fetch group logs: ${res.status} ${res.statusText}`);
            return;
        }
        
        const text = await res.text();
        if (!text.trim()) {
            console.log("No group logs found for user");
            setClubs([]);
            return;
        }
        
        const groupLogs: GroupLog[] = JSON.parse(text);
        console.log("Group logs found:", groupLogs);

        const clubFetches = groupLogs.map(async (log) => {
            try {
                const clubRes = await fetch(`http://localhost:8080/api/bookClubs/${log.groupId}`);
                if (!clubRes.ok) {
                    console.error(`Failed to fetch club ${log.groupId}: ${clubRes.status} ${clubRes.statusText}`);
                    return null;
                }
                const clubText = await clubRes.text();
                if (!clubText.trim()) {
                    console.error(`Empty response for club ${log.groupId}`);
                    return null;
                }
                return JSON.parse(clubText);
            } catch (err) {
                console.error(`Error parsing club ${log.groupId}:`, err);
                return null;
            }
        });

        const clubData = await Promise.all(clubFetches);
        console.log("Raw club data:", clubData);
        // Filter out null values (failed fetches)
        const validClubs = clubData.filter(club => club !== null);
        console.log("Valid clubs:", validClubs);
        setClubs(validClubs);
        } catch (err) {
        console.error("Error loading user's clubs", err);
        }
    };

    fetchUserClubs();
    }, [username]); 

      

    console.log("About to render clubs page");
    
    return (
        <>
            <Head>
                <title>Clubs</title>
            </Head>

            <main>
                <Hotbar />
                <Stack sx={{ paddingTop: 5 }} alignItems="center" gap={2}>
                    <Card sx={{ width: 600 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h3" align="center">
                                Club
                            </Typography>
                            <Stack direction="row" spacing={3} justifyContent="center">
                                <Link href="/createClub">
                                    <Button variant="text" color="info">
                                        Create a Club
                                    </Button>
                                </Link>
                                <Link href="/search_club">
                                    <Button variant="text" color="info">
                                        Find a Club
                                    </Button>
                                </Link>
                                <Link href="/Invitations">
                                    <Button variant="text" color="info">
                                        Invitations
                                    </Button>
                                </Link>
                            </Stack>
                        </CardContent>
                    </Card>

                    
                    {/* Club data table */}
                    <Card sx={{ width: 800 }} elevation={4}>
                        <CardContent>
                            <Typography variant="h5" align="center" sx={{ marginBottom: 2 }}>
                                My Book Club
                            </Typography>
                            <TableContainer component={Paper}>
                                <Table sx={{ minWidth: 650 }} aria-label="clubs table">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center">Group Name</TableCell>
                                            <TableCell align="center">Owner Name</TableCell>
                                            <TableCell align="center">Description</TableCell>
                                            <TableCell align="center">Schedule</TableCell>
                                            <TableCell align="center">Location</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {clubs.length === 0 ? (
                                        <TableRow>
                                        <TableCell colSpan={5} align="center">
                                            <Typography variant="body2" color="text.secondary">
                                            No clubs available yet.
                                            </Typography>
                                        </TableCell>
                                        </TableRow>
                                    ) : (
                                        clubs.map((club) => (
                                        <TableRow key={club.id}>
                                            <TableCell align="center">{club.name}</TableCell>
                                            <TableCell align="center">{club.ownerName || 'N/A'}</TableCell>
                                            <TableCell align="center">{club.description}</TableCell>
                                            <TableCell align="center">{club.meetingSchedule}</TableCell>
                                            <TableCell align="center">{club.location}</TableCell>
                                        </TableRow>
                                        ))
                                    )}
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