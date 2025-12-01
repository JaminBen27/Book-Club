// services/clubSearchService.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface ClubSearchFilters {
    query?: string;
    name?: string;
    location?: string;
    meetingSchedule?: string;
}
//const storedUsername = localStorage.getItem("username");
export interface BookClub {
    id: number;
    name: string;
    ownerName: string;
    description: string;
    location: string;
    meetingSchedule: string;
    isPrivate?: boolean;
}

export interface ClubSearchResponse {
    status: number;
    data: BookClub[];
    total: number;
    filters: ClubSearchFilters;
}

export const clubSearchService = async (
    filters: ClubSearchFilters = {}
): Promise<ClubSearchResponse> => {
    // If no filters are provided, get all clubs
    const hasFilters = Object.values(filters).some(value => value && value.trim() !== '');
    
    let response;
    
    if (hasFilters) {
        // Use search endpoint when filters are provided
        response = await fetch(`${API_BASE_URL}/api/bookClubs/search`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(filters),
        });
    } else {
        // Use direct endpoint to get all clubs when no filters
        response = await fetch(`${API_BASE_URL}/api/bookClubs`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch clubs: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log("API Response:", data);

    return {
        status: response.status,
        data: data.clubs || data,
        total: data.total || data.length,
        filters,
    };
};

