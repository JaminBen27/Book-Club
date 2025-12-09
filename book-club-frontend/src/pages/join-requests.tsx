import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Hotbar from "@/components/hotbar";
import WatsonButton from "@/components/watson-button";
import {
    Button,
    Card,
    CardContent,
    Stack,
    Typography,
    Box,
    Alert,
    Chip,
    CircularProgress,
} from "@mui/material";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface JoinRequest {
    id: number;
    username: string;
    groupId: number;
    status: string;
    createdAt: string;
    updatedAt?: string;
}

interface BookClub {
    id: number;
    name: string;
    ownerName: string;
    description: string;
    location: string;
    meetingSchedule: string;
    isPrivate?: boolean;
}

const JoinRequestsPage = () => {
    const router = useRouter();
    const [username, setUsername] = useState<string>("");
    const [joinRequests, setJoinRequests] = useState<JoinRequest[]>([]);
    const [clubs, setClubs] = useState<Map<number, BookClub>>(new Map());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);
    // Redirect if not logged in
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            const storedUsername = localStorage.getItem("username");
            if (!token || !storedUsername) {
                router.push("/login");
            } else {
                setUsername(storedUsername);
            }
        }
    }, [router]);

    // Load join requests
    useEffect(() => {
        if (username) {
            loadJoinRequests();
        }
    }, [username]);

    const loadJoinRequests = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`${API_BASE_URL}/api/groupLog/requests/owner/${username}`);
            if (!res.ok) {
                throw new Error("Failed to load join requests");
            }
            
            const requests: JoinRequest[] = await res.json();
            setJoinRequests(requests);

            // Load club details for each request
            const clubIds = [...new Set(requests.map(r => r.groupId))];
            const clubMap = new Map<number, BookClub>();
            
            for (const clubId of clubIds) {
                try {
                    const clubRes = await fetch(`${API_BASE_URL}/api/bookClubs/${clubId}`);
                    if (clubRes.ok) {
                        const club: BookClub = await clubRes.json();
                        clubMap.set(clubId, club);
                    }
                } catch (err) {
                    console.error(`Error loading club ${clubId}:`, err);
                }
            }
            
            setClubs(clubMap);
        } catch (err: any) {
            console.error("Error loading join requests:", err);
            setError(err.message || "Failed to load join requests");
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (requestId: number) => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/groupLog/requests/${requestId}/approve`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            if (res.ok) {
                alert("Join request approved!");
                loadJoinRequests(); // Refresh the list
            } else {
                const errorText = await res.text();
                alert(`Failed to approve request: ${errorText}`);
            }
        } catch (err) {
            console.error("Error approving request:", err);
            alert("An error occurred while approving the request.");
        }
    };

    const handleReject = async (requestId: number) => {
        if (!confirm("Are you sure you want to reject this join request?")) {
            return;
        }

        try {
            const res = await fetch(`${API_BASE_URL}/api/groupLog/requests/${requestId}/reject`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            if (res.ok) {
                alert("Join request rejected.");
                loadJoinRequests(); // Refresh the list
            } else {
                const errorText = await res.text();
                alert(`Failed to reject request: ${errorText}`);
            }
        } catch (err) {
            console.error("Error rejecting request:", err);
            alert("An error occurred while rejecting the request.");
        }
    };

    const pendingRequests = joinRequests.filter(r => r.status === "PENDING");

    return (
        <>
            <Head><title>Join Requests</title></Head>
            <Hotbar />
            <Box sx={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
                <Typography variant="h3" sx={{ marginBottom: 3, color: "white" }}>
                    Join Requests
                </Typography>

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
                        <CircularProgress />
                    </Box>
                ) : error ? (
                    <Alert severity="error" sx={{ marginBottom: 2 }}>
                        {error}
                    </Alert>
                ) : pendingRequests.length === 0 ? (
                    <Alert severity="info">
                        No pending join requests for your groups.
                    </Alert>
                ) : (
                    <Stack spacing={2}>
                        {pendingRequests.map((request) => {
                            const club = clubs.get(request.groupId);
                            return (
                                <Card key={request.id} sx={{ backgroundColor: "#1e1e1e", color: "white" }}>
                                    <CardContent>
                                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                            <Box sx={{ flex: 1 }}>
                                                <Typography variant="h6" sx={{ color: "white", marginBottom: 1 }}>
                                                    {club ? club.name : `Club #${request.groupId}`}
                                                </Typography>
                                                {club && (
                                                    <Typography variant="body2" sx={{ color: "gray", marginBottom: 1 }}>
                                                        {club.description}
                                                    </Typography>
                                                )}
                                                <Typography variant="body2" sx={{ color: "gray", marginBottom: 1 }}>
                                                    Requested by: <strong>{request.username}</strong>
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: "gray", marginBottom: 1 }}>
                                                    Requested on: {new Date(request.createdAt).toLocaleDateString()} at {new Date(request.createdAt).toLocaleTimeString()}
                                                </Typography>
                                                <Chip 
                                                    label={request.status} 
                                                    color="warning"
                                                    size="small"
                                                    sx={{ marginTop: 1 }}
                                                />
                                            </Box>
                                            
                                            <Stack direction="row" spacing={1} sx={{ marginLeft: 2 }}>
                                                <Button
                                                    variant="contained"
                                                    color="success"
                                                    onClick={() => handleApprove(request.id)}
                                                >
                                                    Approve
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    color="error"
                                                    onClick={() => handleReject(request.id)}
                                                >
                                                    Reject
                                                </Button>
                                            </Stack>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </Stack>
                )}

                {/* Show all requests (including approved/rejected) in a separate section */}
                {joinRequests.length > pendingRequests.length && (
                    <Box sx={{ marginTop: 4 }}>
                        <Typography variant="h5" sx={{ marginBottom: 2, color: "white" }}>
                            All Requests
                        </Typography>
                        <Stack spacing={2}>
                            {joinRequests
                                .filter(r => r.status !== "PENDING")
                                .map((request) => {
                                    const club = clubs.get(request.groupId);
                                    return (
                                        <Card key={request.id} sx={{ backgroundColor: "#2e2e2e", color: "white", opacity: 0.7 }}>
                                            <CardContent>
                                                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                                    <Box>
                                                        <Typography variant="h6" sx={{ color: "white" }}>
                                                            {club ? club.name : `Club #${request.groupId}`}
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ color: "gray" }}>
                                                            {request.username} - {request.status}
                                                        </Typography>
                                                        <Typography variant="body2" sx={{ color: "gray" }}>
                                                            {new Date(request.createdAt).toLocaleDateString()}
                                                        </Typography>
                                                    </Box>
                                                    <Chip 
                                                        label={request.status} 
                                                        color={request.status === "APPROVED" ? "success" : "error"}
                                                        size="small"
                                                    />
                                                </Stack>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                        </Stack>
                    </Box>
                )}
            </Box>
            <WatsonButton />
        </>
    );
};

export default JoinRequestsPage;

