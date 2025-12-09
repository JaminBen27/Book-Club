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
    TextField,
    Typography,
    Tabs,
    Tab,
    Box,
    Alert,
    Chip,
    Divider,
} from "@mui/material";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface BookClub {
    id: number;
    name: string;
    ownerName: string;
    description: string;
    location: string;
    meetingSchedule: string;
    isPrivate?: boolean;
}

interface Invitation {
    id: number;
    clubId: number;
    clubName: string;
    inviterUsername: string;
    inviteeUsername: string;
    status: 'pending' | 'accepted' | 'declined';
    createdAt: string;
}

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`invitation-tabpanel-${index}`}
            aria-labelledby={`invitation-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

const InvitationsPage = () => {
    const router = useRouter();
    const [username, setUsername] = useState<string>("");
    const [userClubs, setUserClubs] = useState<BookClub[]>([]);
    const [invitations, setInvitations] = useState<Invitation[]>([]);
    const [tabValue, setTabValue] = useState(0);
    
    // Send invitation form state
    const [inviteeUsername, setInviteeUsername] = useState("");
    const [selectedClubId, setSelectedClubId] = useState<number | "">("");
    const [inviteMessage, setInviteMessage] = useState("");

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

    // Load user's clubs and invitations
    useEffect(() => {
        if (username) {
            loadUserClubs();
            loadInvitations();
        }
    }, [username]);

    const loadUserClubs = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/groupLog/user/${username}`);
            if (!res.ok) return;
            
            const text = await res.text();
            if (!text.trim()) return;
            
            const groupLogs = JSON.parse(text);
            const clubFetches = groupLogs.map(async (log: any) => {
                const clubRes = await fetch(`${API_BASE_URL}/api/bookClubs/${log.groupId}`);
                if (!clubRes.ok) return null;
                const clubText = await clubRes.text();
                if (!clubText.trim()) return null;
                return JSON.parse(clubText);
            });
            
            const clubs = await Promise.all(clubFetches);
            setUserClubs(clubs.filter(club => club !== null));
        } catch (err) {
            console.error("Error loading user clubs:", err);
        }
    };

    const loadInvitations = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/invitations/user/${username}`);
            if (!res.ok) {
                console.error("Failed to fetch invitations:", res.status, res.statusText);
                return;
            }
            
            const data = await res.json();
            console.log("Loaded invitations:", data);
            setInvitations(data);
        } catch (err) {
            console.error("Error loading invitations:", err);
        }
    };

    const handleSendInvitation = async () => {
        if (!inviteeUsername.trim() || !selectedClubId) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            const res = await fetch(`${API_BASE_URL}/api/invitations/send`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    inviterUsername: username,
                    inviteeUsername: inviteeUsername.trim(),
                    clubId: selectedClubId,
                    message: inviteMessage.trim()
                }),
            });

            if (res.status === 200) {
                alert("Invitation sent successfully!");
                setInviteeUsername("");
                setSelectedClubId("");
                setInviteMessage("");
            } else {
                const error = await res.text();
                alert(`Failed to send invitation: ${error}`);
            }
        } catch (err) {
            console.error("Error sending invitation:", err);
            alert("An error occurred while sending the invitation.");
        }
    };

    const handleInvitationResponse = async (invitationId: number, action: 'accept' | 'decline') => {
        try {
            console.log(`Attempting to ${action} invitation ${invitationId}`);
            
            // First, let's get the current invitation to see its status
            const getRes = await fetch(`${API_BASE_URL}/api/invitations/${invitationId}`);
            if (getRes.ok) {
                const invitationData = await getRes.json();
                console.log("Current invitation data:", invitationData);
                console.log("Current status:", invitationData.status);
                console.log("Status type:", typeof invitationData.status);
            }
            
            const res = await fetch(`${API_BASE_URL}/api/invitations/${invitationId}/${action}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            });

            console.log(`Response status: ${res.status}`);
            const responseText = await res.text();
            console.log(`Response: ${responseText}`);

            if (res.status === 200) {
                alert(`Invitation ${action}ed successfully!`);
                loadInvitations(); // Refresh invitations
                loadUserClubs(); // Refresh clubs in case they joined
            } else {
                alert(`Failed to ${action} invitation: ${responseText}`);
            }
        } catch (err) {
            console.error(`Error ${action}ing invitation:`, err);
            alert(`An error occurred while ${action}ing the invitation.`);
        }
    };

    const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
        setTabValue(newValue);
    };

    return (
        <>
            <Head><title>Invitations</title></Head>
            <Hotbar />
            <Box sx={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
                <Typography variant="h3" sx={{ marginBottom: 3, color: "white" }}>
                    Invitations
                </Typography>

                <Box sx={{ borderBottom: 1, borderColor: 'divider', marginBottom: 2 }}>
                    <Tabs value={tabValue} onChange={handleTabChange} aria-label="invitation tabs">
                        <Tab label="Send Invitation" />
                        <Tab label="Received Invitations" />
                    </Tabs>
                </Box>

                {/* Send Invitation Tab */}
                <TabPanel value={tabValue} index={0}>
                    <Card sx={{ maxWidth: 600, margin: "0 auto" }}>
                        <CardContent>
                            <Typography variant="h5" sx={{ marginBottom: 2 }}>
                                Send Invitation
                            </Typography>
                            
                            <Stack spacing={2}>
                                <TextField
                                    label="Username to invite"
                                    value={inviteeUsername}
                                    onChange={(e) => setInviteeUsername(e.target.value)}
                                    fullWidth
                                    required
                                />
                                
                                <TextField
                                    select
                                    //label="Select Club"
                                    value={selectedClubId}
                                    onChange={(e) => setSelectedClubId(Number(e.target.value))}
                                    fullWidth
                                    required
                                    SelectProps={{ native: true }}
                                >
                                    <option value="">Choose a club...</option>
                                    {userClubs.map((club) => (
                                        <option key={club.id} value={club.id}>
                                            {club.name}
                                        </option>
                                    ))}
                                </TextField>
                                
                                <TextField
                                    label="Message (optional)"
                                    value={inviteMessage}
                                    onChange={(e) => setInviteMessage(e.target.value)}
                                    fullWidth
                                    multiline
                                    rows={3}
                                    placeholder="Add a personal message to your invitation..."
                                />
                                
                                <Button
                                    variant="contained"
                                    onClick={handleSendInvitation}
                                    disabled={!inviteeUsername.trim() || !selectedClubId}
                                    sx={{ marginTop: 2 }}
                                >
                                    Send Invitation
                                </Button>
                            </Stack>
                        </CardContent>
                    </Card>
                </TabPanel>

                {/* Received Invitations Tab */}
                <TabPanel value={tabValue} index={1}>
                    <Typography variant="h5" sx={{ marginBottom: 2, color: "white" }}>
                        Received Invitations
                    </Typography>
                    
                    {invitations.length === 0 ? (
                        <Alert severity="info">
                            No invitations received yet.
                        </Alert>
                    ) : (
                        <Stack spacing={2}>
                            {invitations.map((invitation) => (
                                <Card key={invitation.id} sx={{ backgroundColor: "#1e1e1e", color: "white" }}>
                                    <CardContent>
                                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                                            <Box>
                                                <Typography variant="h6" sx={{ color: "white" }}>
                                                    {invitation.clubName}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: "gray" }}>
                                                    Invited by: {invitation.inviterUsername}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: "gray" }}>
                                                    {new Date(invitation.createdAt).toLocaleDateString()}
                                                </Typography>
                                                <Chip 
                                                    label={invitation.status} 
                                                    color={invitation.status === 'pending' ? 'warning' : invitation.status === 'accepted' ? 'success' : 'error'}
                                                    size="small"
                                                    sx={{ marginTop: 1 }}
                                                />
                                            </Box>
                                            
                                            <Stack direction="row" spacing={1}>
                                                <Button
                                                    variant="contained"
                                                    color="success"
                                                    size="small"
                                                    onClick={() => handleInvitationResponse(invitation.id, 'accept')}
                                                >
                                                    Accept
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    color="error"
                                                    size="small"
                                                    onClick={() => handleInvitationResponse(invitation.id, 'decline')}
                                                >
                                                    Decline
                                                </Button>
                                            </Stack>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            ))}
                        </Stack>
                    )}
                </TabPanel>
            </Box>
            <WatsonButton />
        </>
    );
};

export default InvitationsPage;
