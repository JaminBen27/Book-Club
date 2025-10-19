// services/clubSearchService.ts

export interface ClubSearchFilters {
    query?: string;
    name?: string;
    location?: string;
    meetingSchedule?: string;
}

export interface BookClub {
    id: number;
    name: string;
    description: string;
    location: string;
    meetingSchedule: string;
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
    const response = await fetch("http://localhost:8080/api/bookClubs/search", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            // You can also add Authorization headers here if needed
        },
        body: JSON.stringify(filters),
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch clubs: ${response.statusText}`);
    }

    const data = await response.json();

    return {
        status: response.status,
        data: data.clubs || data,
        total: data.total || data.length,
        filters,
    };
};

