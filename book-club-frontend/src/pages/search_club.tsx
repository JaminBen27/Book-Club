import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import Hotbar from "@/components/hotbar";
import { clubSearchService, ClubSearchFilters } from "@/services/clubSearchService";
import { Button } from "@mui/material";
import WatsonButton from "@/components/watson-button";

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

export default function SearchClubPage() {
    const router = useRouter();
    const [query, setQuery] = useState<string>("");
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const [filters, setFilters] = useState<ClubSearchFilters>({});
    const [filterOptions, setFilterOptions] = useState<{ locations: string[] } | null>(null);
    const [showFilters, setShowFilters] = useState<boolean>(false);
    const [requestedClubs, setRequestedClubs] = useState<Set<number>>(new Set());
    const [userClubIds, setUserClubIds] = useState<Set<number>>(new Set());

    // Redirect if not logged in (browser only)
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

    // Load user's club IDs to filter them out from search results
    useEffect(() => {
        const loadUserClubs = async () => {
            if (typeof window === "undefined") return;
            const username = localStorage.getItem("username");
            if (!username) return;

            try {
                const res = await fetch(`${API_BASE_URL}/api/groupLog/user/${username}`);
                if (!res.ok) return;

                const text = await res.text();
                if (!text.trim()) return;

                const groupLogs: { groupId: number }[] = JSON.parse(text);
                const clubIds = new Set<number>(groupLogs.map((log) => log.groupId));
                setUserClubIds(clubIds);
            } catch (err) {
                console.error("Error loading user's clubs:", err);
            }
        };

        loadUserClubs();
    }, []);

    // Load filter options
    useEffect(() => {
        async function fetchFilterOptions() {
            try {
                const res = await fetch(`${API_BASE_URL}/api/bookClubs/filters`);
                const data = await res.json();
                setFilterOptions(data);
            } catch (err) {
                console.error("Failed to fetch filter options:", err);
            }
        }

        fetchFilterOptions();
    }, []);

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            await handleSearch();
        }
    };

    const handleSearch = async () => {
        try {
            const response = await clubSearchService({
                query,
                ...filters
            });

            if (response.status === 200) {
                // Filter out clubs the user is already in
                const filteredClubs = response.data.filter(club => !userClubIds.has(club.id));
                setClubs(filteredClubs);
            } else {
                console.error("Search failed with status:", response.status);
                alert(`Search failed with status ${response.status}. Please try again.`);
            }
        } catch (error) {
            console.error("Error during search:", error);
            alert(`Search error: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    };
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

    const handleFilterChange = (key: keyof ClubSearchFilters, value: string | undefined) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => setFilters({});

    const handleJoinClub = async (clubId: number, isPrivate: boolean = false) => {
        if (typeof window === "undefined") return;
        const username = localStorage.getItem("username");
        if (!username) {
            alert("You must be logged in to join a club.");
            return;
        }

        const payload = { username, groupId: clubId };

        try {
            if (isPrivate) {
                // For private clubs, send a join request
                const res = await fetch(`${API_BASE_URL}/api/groupLog/requestJoin`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });

                if (res.status === 200 || res.status === 201) {
                    setRequestedClubs(prev => new Set(prev).add(clubId));
                    alert("Join request sent! The club owner will review your request.");
                } else if (res.status === 409) {
                    setRequestedClubs(prev => new Set(prev).add(clubId));
                    alert("You have already requested to join this club.");
                } else {
                    // Fallback: if request endpoint doesn't exist, try regular join
                    const fallbackRes = await fetch(`${API_BASE_URL}/api/groupLog/join`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload),
                    });
                    if (fallbackRes.status === 200 || fallbackRes.status === 201) {
                        setRequestedClubs(prev => new Set(prev).add(clubId));
                        alert("Join request sent! The club owner will review your request.");
                    } else {
                        alert("Failed to send join request.");
                    }
                }
            } else {
                // For public clubs, join directly
                const res = await fetch(`${API_BASE_URL}/api/groupLog/join`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });

                if (res.status === 200) {
                    // Add club to user's club IDs and remove from search results
                    setUserClubIds(prev => new Set(prev).add(clubId));
                    setClubs(prev => prev.filter(club => club.id !== clubId));
                    alert("Successfully joined the club!");
                } else if (res.status === 409) {
                    // Already a member, add to user's club IDs and remove from search results
                    setUserClubIds(prev => new Set(prev).add(clubId));
                    setClubs(prev => prev.filter(club => club.id !== clubId));
                    alert("You already joined this club.");
                } else {
                    alert("Failed to join the club.");
                }
            }
        } catch (err) {
            console.error("Join failed", err);
            alert("An error occurred.");
        }
    };

    return (
        <>
            <Head><title>Search Book Clubs</title></Head>
            <Hotbar />
            <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto", color: "white" }}>
                <h1 style={{ marginBottom: "30px" }}>Search Book Clubs</h1>

                {/* Search input */}
                <div style={{ marginBottom: "20px" }}>
                    <input
                        type="text"
                        onKeyDown={handleKeyDown}
                        placeholder="Search clubs by name, description, or current book..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ padding: "12px", width: "100%", maxWidth: "500px", fontSize: "16px", border: "1px solid #ddd", borderRadius: "4px", marginRight: "10px" }}
                    />
                    <Button onClick={handleSearch} style={{ padding: "8px 24px", fontSize: "16px", backgroundColor: "green", color: "white", border: "none", borderRadius: "4px", marginRight: "10px", cursor: "pointer" }}>Search</Button>
                    <Button onClick={() => setShowFilters(!showFilters)} style={{ padding: "12px 24px", fontSize: "16px", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                        {showFilters ? "Hide Filters" : "Show Filters"}
                    </Button>
                </div>

                {/* Filters */}
                {showFilters && filterOptions && (
                    <div style={{ backgroundColor: "#222", padding: "20px", borderRadius: "8px", marginBottom: "20px", border: "1px solid #444" }}>
                        <h3 style={{ marginTop: 0, marginBottom: "15px" }}>Filters</h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "15px" }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Location:</label>
                                <select value={filters.location || ""} onChange={(e) => handleFilterChange('location', e.target.value || undefined)}>
                                    <option value="">All Locations</option>
                                    {filterOptions.locations.map(location => <option key={location} value={location}>{location}</option>)}
                                </select>
                            </div>
                        </div>
                        <Button onClick={clearFilters} style={{ padding: "8px 16px", fontSize: "14px", backgroundColor: "red", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                            Clear All Filters
                        </Button>
                    </div>
                )}

                {/* Results */}
                <div>
                    <h2 style={{ marginBottom: "20px" }}>Results {clubs.length > 0 && `(${clubs.length} clubs found)`}</h2>
                    {clubs.map(club => <ClubCard key={club.id} club={club} onJoin={handleJoinClub} isRequested={requestedClubs.has(club.id)} />)}
                </div>
            </div>
            <WatsonButton />
        </>
    );
};


// Simple ClubCard component
const ClubCard = ({ club, onJoin, isRequested }: { club: BookClub; onJoin: (clubId: number, isPrivate: boolean) => void; isRequested: boolean }) => {
    const isPrivate = club.isPrivate || false;
    const buttonText = isRequested ? "Requested" : (isPrivate ? "Request Join" : "Join");
    const buttonDisabled = isRequested;
    const buttonStyle = {
        padding: "8px 16px",
        fontSize: "14px",
        backgroundColor: buttonDisabled ? "#666" : (isPrivate ? "#ff9800" : "blue"),
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: buttonDisabled ? "not-allowed" : "pointer",
        opacity: buttonDisabled ? 0.6 : 1
    };

    return (
        <div style={{ backgroundColor: "#1e1e1e", padding: "20px", borderRadius: "8px", marginBottom: "15px", border: "1px solid #333" }}>
            <h3 style={{ marginTop: 0 }}>{club.name}</h3>
            <p>{club.description}</p>
            <p><strong>Owner:</strong> {club.ownerName}</p>
            <p><strong>Location:</strong> {club.location}</p>
            <p><strong>Meeting Schedule:</strong> {club.meetingSchedule}</p>
            <p><strong>Public or Private:</strong> {isPrivate ? 'Private' : 'Public'}</p>
            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button 
                    onClick={() => onJoin(club.id, isPrivate)} 
                    disabled={buttonDisabled}
                    style={buttonStyle}
                >
                    {buttonText}
                </button>
                <Link href={`/club/${club.id}`} style={{ textDecoration: "none" }}>
                    <button style={{ padding: "8px 16px", fontSize: "14px", backgroundColor: "grey", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>View Details</button>
                </Link>
            </div>
        </div>
    );
};
