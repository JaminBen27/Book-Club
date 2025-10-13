import React, { useState, useEffect } from "react";
import Link from "next/link";
import Hotbar from "@/components/hotbar";
import Head from "next/head";
import { useRouter } from "next/router";
import { clubSearchService, ClubSearchFilters } from "@/services/clubSearchService";
import { BookClub } from "@/data/mockClubs";
import { getFilterOptions } from "@/services/clubSearchService";

const SearchClubPage = () => {
    const router = useRouter();
    const [query, setQuery] = useState<string>("");
    const [clubs, setClubs] = useState<BookClub[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [showFilters, setShowFilters] = useState<boolean>(false);
    const [filters, setFilters] = useState<ClubSearchFilters>({});
    const [filterOptions, setFilterOptions] = useState<any>(null);

    // Check for authentication on mount (client-side only)
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (!token) {
                // For testing purposes, create a mock token
                localStorage.setItem('token', 'mock-token-for-testing');
                localStorage.setItem('username', 'test-user');
                console.log('Mock authentication set for testing');
            }
        }
    }, [router]);

    // Load filter options
    useEffect(() => {
        setFilterOptions(getFilterOptions());
    }, []);

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            await handleSearch();
        }
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            const searchFilters: ClubSearchFilters = {
                query: query.trim() || undefined,
                ...filters
            };

            const response = await clubSearchService(searchFilters);
            
            if (response.status === 200) {
                setClubs(response.data);
            } else {
                alert("Search failed, please try again.");
            }
        } catch (error) {
            console.error("Error during search:", error);
            alert("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (filterType: keyof ClubSearchFilters, value: any) => {
        setFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    };

    const clearFilters = () => {
        setFilters({});
        setQuery("");
    };

    const ClubCard = ({ club }: { club: BookClub }) => (
        <div style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '20px',
            marginBottom: '20px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{club.name}</h3>
            <p style={{ margin: '0 0 15px 0', color: '#666', lineHeight: '1.5' }}>{club.description}</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '15px' }}>
                <span style={{ 
                    backgroundColor: '#e3f2fd', 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '12px',
                    color: '#1976d2'
                }}>
                    {club.genre}
                </span>
                <span style={{ 
                    backgroundColor: '#f3e5f5', 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '12px',
                    color: '#7b1fa2'
                }}>
                    {club.location}
                </span>
                <span style={{ 
                    backgroundColor: '#e8f5e8', 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '12px',
                    color: '#388e3c'
                }}>
                    {club.size} ({club.memberCount}/{club.maxMembers} members)
                </span>
                {club.isOnline && (
                    <span style={{ 
                        backgroundColor: '#fff3e0', 
                        padding: '4px 8px', 
                        borderRadius: '4px', 
                        fontSize: '12px',
                        color: '#f57c00'
                    }}>
                        Online
                    </span>
                )}
                {club.isInPerson && (
                    <span style={{ 
                        backgroundColor: '#e0f2f1', 
                        padding: '4px 8px', 
                        borderRadius: '4px', 
                        fontSize: '12px',
                        color: '#00695c'
                    }}>
                        In-Person
                    </span>
                )}
            </div>

            <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                <strong>Organizer:</strong> {club.organizer} | 
                <strong> Meeting:</strong> {club.meetingDay} at {club.meetingTime} ({club.meetingFrequency})
            </div>

            {club.currentBook && (
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                    <strong>Current Book:</strong> {club.currentBook}
                </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {club.tags.map(tag => (
                    <span key={tag} style={{ 
                        backgroundColor: '#f5f5f5', 
                        padding: '2px 6px', 
                        borderRadius: '3px', 
                        fontSize: '11px',
                        color: '#666'
                    }}>
                        #{tag}
                    </span>
                ))}
            </div>
        </div>
    );

    return (
        <>
            <Head>
                <title>Search Book Clubs</title>
            </Head>
            <Hotbar />
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "1200px", margin: "0 auto", color: "white" }}>
                <h1 style={{ marginBottom: "30px", color: "white" }}>Search Book Clubs</h1>
                
                {/* Search input */}
                <div style={{ marginBottom: "20px" }}>
                    <input
                        type="text"
                        onKeyDown={handleKeyDown}
                        placeholder="Search clubs by name, description, organizer, or tags..."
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
                        disabled={loading}
                        style={{
                            padding: "12px 24px",
                            fontSize: "16px",
                            backgroundColor: loading ? "#ccc" : "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            cursor: loading ? "not-allowed" : "pointer",
                            marginRight: "10px"
                        }}
                    >
                        {loading ? "Searching..." : "Search"}
                    </button>
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        style={{
                            padding: "12px 24px",
                            fontSize: "16px",
                            backgroundColor: "#6c757d",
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
                        backgroundColor: "black",
                        padding: "20px",
                        borderRadius: "8px",
                        marginBottom: "20px",
                        border: "1px solid #dee2e6"
                    }}>
                        <h3 style={{ marginTop: "0", marginBottom: "15px" }}>Filters</h3>
                        
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", marginBottom: "15px" }}>
                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Genre:</label>
                                <select
                                    value={filters.genre || ""}
                                    onChange={(e) => handleFilterChange('genre', e.target.value || undefined)}
                                >
                                    <option value="">All Genres</option>
                                    {filterOptions.genres.map((genre: string) => (
                                        <option key={genre} value={genre}>{genre}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Location:</label>
                                <select
                                    value={filters.location || ""}
                                    onChange={(e) => handleFilterChange('location', e.target.value || undefined)}
                                >
                                    <option value="">All Locations</option>
                                    {filterOptions.locations.map((location: string) => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Size:</label>
                                <select
                                    value={filters.size || ""}
                                    onChange={(e) => handleFilterChange('size', e.target.value || undefined)}
                                >
                                    <option value="">All Sizes</option>
                                    {filterOptions.sizes.map((size: string) => (
                                        <option key={size} value={size}>{size.charAt(0).toUpperCase() + size.slice(1)}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Meeting Frequency:</label>
                                <select
                                    value={filters.meetingFrequency || ""}
                                    onChange={(e) => handleFilterChange('meetingFrequency', e.target.value || undefined)}
                                >
                                    <option value="">All Frequencies</option>
                                    {filterOptions.meetingFrequencies.map((freq: string) => (
                                        <option key={freq} value={freq}>{freq.charAt(0).toUpperCase() + freq.slice(1)}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
                            <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                <input
                                    type="checkbox"
                                    checked={filters.isOnline === true}
                                    onChange={(e) => handleFilterChange('isOnline', e.target.checked ? true : undefined)}
                                />
                                Online Only
                            </label>
                            <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                <input
                                    type="checkbox"
                                    checked={filters.isInPerson === true}
                                    onChange={(e) => handleFilterChange('isInPerson', e.target.checked ? true : undefined)}
                                />
                                In-Person Only
                            </label>
                        </div>

                        <button
                            onClick={clearFilters}
                            style={{
                                padding: "8px 16px",
                                fontSize: "14px",
                                backgroundColor: "#dc3545",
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

                <div>
                    <h2 style={{ marginBottom: "20px" }}>
                        Results {clubs.length > 0 && `(${clubs.length} clubs found)`}
                    </h2>
                    
                    {loading ? (
                        <div style={{ textAlign: "center", padding: "40px" }}>
                            <div style={{ fontSize: "18px", color: "#666" }}>Searching for clubs...</div>
                        </div>
                    ) : clubs.length === 0 && !loading ? (
                        <div style={{ textAlign: "center", padding: "40px" }}>
                            <div style={{ fontSize: "18px", color: "#666" }}>
                                {Object.keys(filters).length > 0 || query ? 
                                    "No clubs found matching your criteria. Try adjusting your filters." : 
                                    "Enter a search term or adjust filters to find book clubs."
                                }
                            </div>
                        </div>
                    ) : (
                        clubs.map((club) => (
                            <ClubCard key={club.id} club={club} />
                        ))
                    )}
                </div>
            </div>
        </>
    );
};

export default SearchClubPage;