import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
    Stack,
    TextField,
    Paper,
    Avatar,
    Chip,
    CircularProgress,
    Alert,
    Divider,
    IconButton,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import Hotbar from "@/components/hotbar";
import { sendMessage, getMessagesForClub, Message as ApiMessage } from "@/services/messagingService";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface BookClub {
    id: number;
    name: string;
    ownerName?: string;
    description: string;
    location: string;
    meetingSchedule: string;
    isPrivate?: boolean;
}

interface Message {
    id: number;
    username: string;
    message: string;
    timestamp: string;
}

interface Member {
    username: string;
}

export default function ViewClubPage() {
    const router = useRouter();
    const { id } = router.query;
    const clubId = id ? parseInt(id as string) : null;

    const [club, setClub] = useState<BookClub | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [members, setMembers] = useState<Member[]>([]);
    const [currentUsername, setCurrentUsername] = useState<string | null>(null);
    const [sending, setSending] = useState(false);
    
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Load current user's username
    useEffect(() => {
        if (typeof window !== "undefined") {
            const username = localStorage.getItem("username");
            // Handle empty string as null
            const processedUsername = username && username.trim() ? username : null;
            setCurrentUsername(processedUsername);
        }
    }, []);

    // Fetch club data
    useEffect(() => {
        if (!clubId) return;

        const fetchClub = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/bookClubs/${clubId}`);
                if (!res.ok) {
                    throw new Error(`Failed to fetch club: ${res.status}`);
                }
                const text = await res.text();
                if (!text.trim()) {
                    throw new Error("Empty response from server");
                }
                const clubData = JSON.parse(text);
                setClub(clubData);
            } catch (err) {
                console.error("Error fetching club:", err);
                setError(err instanceof Error ? err.message : "Failed to load club");
            } finally {
                setLoading(false);
            }
        };

        fetchClub();
    }, [clubId]);

    // Fetch members
    useEffect(() => {
        if (!clubId) return;

        const fetchMembers = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/api/groupLog/group/${clubId}`);
                if (res.ok) {
                    const text = await res.text();
                    if (text.trim()) {
                        const groupLogs = JSON.parse(text);
                        const memberUsernames = groupLogs.map((log: any) => ({ username: log.username }));
                        setMembers(memberUsernames);
                    }
                }
            } catch (err) {
                console.error("Error fetching members:", err);
            }
        };

        fetchMembers();
    }, [clubId]);

    // Fetch messages
    useEffect(() => {
        if (!clubId) return;

        const fetchMessages = async () => {
            try {
                const apiMessages = await getMessagesForClub(clubId);
                // Convert API messages to the format expected by the UI
                const formattedMessages: Message[] = apiMessages.map((msg: ApiMessage) => ({
                    id: msg.id,
                    username: msg.senderUsername,
                    message: msg.content,
                    timestamp: msg.createdAt,
                }));
                setMessages(formattedMessages);
            } catch (err) {
                console.error("Error fetching messages:", err);
            }
        };

        fetchMessages();
        
        // Set up polling to refresh messages (every 2 seconds)
        const interval = setInterval(fetchMessages, 2000);
        return () => clearInterval(interval);
    }, [clubId]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !currentUsername || !clubId || sending) return;

        setSending(true);
        const messageToSend = newMessage.trim();
        setNewMessage("");

        try {
            const apiMessage = await sendMessage({
                clubId,
                senderUsername: currentUsername,
                content: messageToSend,
            });

            // Convert API message to UI format and add to messages
            const formattedMessage: Message = {
                id: apiMessage.id,
                username: apiMessage.senderUsername,
                message: apiMessage.content,
                timestamp: apiMessage.createdAt,
            };
            setMessages((prev) => [...prev, formattedMessage]);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Failed to send message. Please try again.";
            alert(errorMessage);
            setNewMessage(messageToSend); // Restore message on error
        } finally {
            setSending(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    }; 

    if (!club) return null;

    return (
        <>
            <Head>
                <title>{club.name} - Book Club</title>
            </Head>
            <Hotbar />
            <Box sx={{ p: 3, maxWidth: 1400, mx: "auto" }}>
                <Stack spacing={3}>
                    {/* Club Header */}
                    <Card elevation={4}>
                        <CardContent>
                            <Stack spacing={2}>
                                <Typography variant="h3" fontWeight={700}>
                                    {club.name}
                                </Typography>
                                <Typography variant="body1" color="text.secondary">
                                    {club.description}
                                </Typography>
                                <Divider />
                                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Owner
                                        </Typography>
                                        <Typography variant="body1">
                                            {club.ownerName || "N/A"}
                                        </Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Location
                                        </Typography>
                                        <Typography variant="body1">
                                            {club.location}
                                        </Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Meeting Schedule
                                        </Typography>
                                        <Typography variant="body1">
                                            {club.meetingSchedule}
                                        </Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="subtitle2" color="text.secondary">
                                            Members
                                        </Typography>
                                        <Typography variant="body1">
                                            {members.length} member{members.length !== 1 ? "s" : ""}
                                        </Typography>
                                    </Box>
                                </Box>
                                <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                                    <Button
                                        variant="contained"
                                        component={Link}
                                        href={`/readList?username=${encodeURIComponent(club.name)}`}
                                    >
                                        View Reading List
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        onClick={() => router.push("/clubs")}
                                    >
                                        Back to Clubs
                                    </Button>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>

                    {/* Main Content Grid */}
                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 3 }}>
                        {/* Chat Section */}
                        <Box>
                            <Card elevation={4} sx={{ height: "600px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
                                <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column", p: 0, minHeight: 0, overflow: "hidden" }}>
                                    <Box sx={{ p: 2, borderBottom: 1, borderColor: "divider" }}>
                                        <Typography variant="h6">Group Chat</Typography>
                                    </Box>
                                    <Box
                                        ref={chatContainerRef}
                                        sx={{
                                            flex: "1 1 auto",
                                            overflowY: "auto",
                                            p: 2,
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 1,
                                            minHeight: 0, // Important for flex scrolling
                                        }}
                                    >
                                        {messages.length === 0 ? (
                                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%", color: "text.secondary" }}>
                                                <Typography>No messages yet. Start the conversation!</Typography>
                                            </Box>
                                        ) : (
                                            messages.map((msg) => (
                                                <Box
                                                    key={msg.id}
                                                    sx={{
                                                        display: "flex",
                                                        gap: 1,
                                                        alignSelf: msg.username === currentUsername ? "flex-end" : "flex-start",
                                                        maxWidth: "70%",
                                                    }}
                                                >
                                                    {msg.username !== currentUsername && (
                                                        <Avatar sx={{ width: 32, height: 32 }}>
                                                            {msg.username.charAt(0)}
                                                        </Avatar>
                                                    )}
                                                    <Paper
                                                        elevation={1}
                                                        sx={{
                                                            p: 1.5,
                                                            bgcolor: msg.username === currentUsername ? "primary.main" : "grey",
                                                            color: msg.username === currentUsername ? "primary.contrastText" : "text.primary",
                                                        }}
                                                    >
                                                        {msg.username !== currentUsername && (
                                                            <Typography variant="caption" sx={{ display: "block", mb: 0.5, opacity: 0.8 }}>
                                                                {msg.username}
                                                            </Typography>
                                                        )}
                                                        <Typography variant="body2">{msg.message}</Typography>
                                                        <Typography variant="caption" sx={{ display: "block", mt: 0.5, opacity: 0.7, fontSize: "0.7rem" }}>
                                                            {new Date(msg.timestamp).toLocaleTimeString()}
                                                        </Typography>
                                                    </Paper>
                                                    {msg.username === currentUsername && (
                                                        <Avatar sx={{ width: 32, height: 32 }}>
                                                            {msg.username.charAt(0).toUpperCase()}
                                                        </Avatar>
                                                    )}
                                                </Box>
                                            ))
                                        )}
                                        <div ref={messagesEndRef} />
                                    </Box>
                                    <Box sx={{ 
                                        p: 2, 
                                        borderTop: 1, 
                                        borderColor: "divider",
                                        flexShrink: 0, // Prevent this box from shrinking
                                        backgroundColor: "background.paper",
                                        position: "relative", // Ensure it's positioned
                                        zIndex: 1 // Ensure it's above other content
                                    }}>
                                        {!currentUsername && (
                                            <Alert severity="warning" sx={{ mb: 1 }}>
                                                You must be logged in to send messages. Please refresh the page or log in again.
                                            </Alert>
                                        )}
                                        <Stack direction="row" spacing={1}>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                placeholder={currentUsername ? "Type a message..." : "Please log in to send messages"}
                                                value={newMessage}
                                                onChange={(e) => setNewMessage(e.target.value)}
                                                onKeyPress={handleKeyPress}
                                                disabled={sending || !currentUsername}
                                                sx={{
                                                    "& .MuiInputBase-root": {
                                                        backgroundColor: "background.paper"
                                                    }
                                                }}
                                            />
                                            <IconButton
                                                color="primary"
                                                onClick={handleSendMessage}
                                                disabled={!newMessage.trim() || sending || !currentUsername}
                                                title={!currentUsername ? "You must be logged in to send messages" : "Send message"}
                                            >
                                                {sending ? <CircularProgress size={20} /> : <SendIcon />}
                                            </IconButton>
                                        </Stack>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>

                        {/* Members Section */}
                        <Box>
                            <Card elevation={4}>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>
                                        Members ({members.length})
                                    </Typography>
                                    <Divider sx={{ mb: 2 }} />
                                    <Stack spacing={1}>
                                        {members.length === 0 ? (
                                            <Typography variant="body2" color="text.secondary">
                                                No members found
                                            </Typography>
                                        ) : (
                                            members.map((member, index) => (
                                                <Box key={index} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                                    <Avatar sx={{ width: 32, height: 32 }}>
                                                        {member.username.charAt(0).toUpperCase()}
                                                    </Avatar>
                                                    <Typography variant="body2">{member.username}</Typography>
                                                    {member.username === club.ownerName && (
                                                        <Chip label="Owner" size="small" color="primary" />
                                                    )}
                                                </Box>
                                            ))
                                        )}
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Box>
                    </Box>
                </Stack>
            </Box>
        </>
    );
}

