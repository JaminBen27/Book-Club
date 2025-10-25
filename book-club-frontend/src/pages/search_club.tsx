import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";
import Hotbar from "@/components/hotbar";
import { clubSearchService, ClubSearchFilters } from "@/services/clubSearchService";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface BookClub {
    id: number;
    name: string;
    //ownerName: string;
    description: string;
    location: string;
    meetingSchedule: string;
}

const SearchClubPage = () => {
    const router = useRouter();
    const [query, setQuery] = useState<string>("");
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const [filters, setFilters] = useState<ClubSearchFilters>({});
    const [filterOptions, setFilterOptions] = useState<{
        locations: string[];
    } | null>(null);
    const [showFilters, setShowFilters] = useState<boolean>(false);

    useEffect(() => {
        // Redirect if not logged in
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

        // Load dropdown filter options (can be fetched from backend too)
    useEffect(() => {
        async function fetchFilterOptions() {
            try {
                const res = await fetch("http://localhost:8080/api/bookClubs/filters");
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
                setClubs(response.data);
                console.log("Search results:", response.data);
            } else {
                alert("Search failed, please try again.");
            }
        } catch (error) {
            console.error("Error during search:", error);
            alert("An error occurred. Please try again later.");
        }
    };

    const handleFilterChange = (key: keyof ClubSearchFilters, value: string | undefined) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({});
    };
    const handleJoinClub = async (clubId: number) => {
        const username = localStorage.getItem("username");
        if (!username) {
            alert("You must be logged in to join a club.");
            return;
        }
    
        const payload = {
            username,
            groupId: clubId,
        };
    
        try {
            const res = await fetch("http://localhost:8080/api/groupLog/join", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
    
            if (res.status === 200) {
                alert("Successfully joined the club!");
            } else if (res.status === 409) {
                alert("You already joined this club.");
            } else {
                alert("Failed to join the club.");
            }
        } catch (err) {
            console.error("Join failed", err);
            alert("An error occurred.");
        }
    };
    
    return (
        <>
            <Head>
                <title>Search Book Clubs</title>
            </Head>
            <Hotbar />
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto", color: "white" }}>
                <h1 style={{ marginBottom: "30px" }}>Search Book Clubs</h1>

                {/* Search input */}
                <div style={{ marginBottom: "20px" }}>
                    <input
                        type="text"
                        onKeyDown={handleKeyDown}
                        placeholder="Search clubs by name, description, or current book..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{
                            padding: "12px",
                            width: "100%",
                            maxWidth: "500px",
                            fontSize: "16px",
                            border: "1px solid #ddd",
                            borderRadius: "4px",
                            marginRight: "10px"
                        }}
                    />
                    <button
                        onClick={handleSearch}
                        style={{
                            padding: "12px 24px",
                            fontSize: "16px",
                            backgroundColor: "blue",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            marginRight: "10px",
                            cursor: "pointer"
                        }}
                    >
                        Search
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        style={{
                            padding: "12px 24px",
                            fontSize: "16px",
                            backgroundColor: "grey",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: "pointer"
                        }}
                    >
                        {showFilters ? "Hide Filters" : "Show Filters"}
                    </button>
                </div>

                {/* Filters */}
                {showFilters && filterOptions && (
                    <div style={{
                        backgroundColor: "#222",
                        padding: "20px",
                        borderRadius: "8px",
                        marginBottom: "20px",
                        border: "1px solid #444"
                    }}>
                        <h3 style={{ marginTop: 0, marginBottom: "15px" }}>Filters</h3>

                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                            gap: "15px",
                            marginBottom: "15px"
                        }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Location:</label>
                                <select
                                    value={filters.location || ""}
                                    onChange={(e) => handleFilterChange('location', e.target.value || undefined)}
                                >
                                    <option value="">All Locations</option>
                                    {filterOptions.locations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={clearFilters}
                            style={{
                                padding: "8px 16px",
                                fontSize: "14px",
                                backgroundColor: "red",
                                color: "white",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer"
                            }}
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}

                {/* Results */}
                <div>
                    <h2 style={{ marginBottom: "20px" }}>
                        Results {clubs.length > 0 && `(${clubs.length} clubs found)`}
                    </h2>

                    {clubs.map((club) => (
                     <ClubCard key={club.id} club={club} onJoin={handleJoinClub} />
                    ))}

                </div>
            </div>
        </>
    );
};

export default SearchClubPage;

// Simple ClubCard component
const ClubCard = ({ club, onJoin }: { club: BookClub; onJoin: (clubId: number) => void }) => (
    <div style={{
        backgroundColor: "#1e1e1e",
        padding: "20px",
        borderRadius: "8px",
        marginBottom: "15px",
        border: "1px solid #333"
    }}>
        <h3 style={{ marginTop: 0 }}>{club.name}</h3>
        <p>{club.description}</p>
        <p><strong>Location:</strong> {club.location}</p>
        <p><strong>Meeting Schedule:</strong> {club.meetingSchedule}</p>
        <button onClick={() => onJoin(club.id)}>
            Join
        </button>
    
    </div>
);
