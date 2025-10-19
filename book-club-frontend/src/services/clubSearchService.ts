// services/clubSearchService.ts

export interface ClubSearchFilters {
    query?: string;
    name?: string;
    location?: string;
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

export async function clubSearchService(filters: ClubSearchFilters = {}): Promise<ClubSearchResponse> {
    const params = new URLSearchParams();

    if (filters.query) params.append("query", filters.query);
    if (filters.name) params.append("name", filters.name);
    if (filters.location) params.append("location", filters.location);

    const response = await fetch(`/api/bookclubs/search?${params.toString()}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            // Add auth headers here if needed, like:
            // Authorization: `Bearer ${token}`
        },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch clubs: ${response.statusText}`);
    }

    const data = await response.json();

    return {
        status: response.status,
        data: data.clubs || data,  // depends on your backend format
        total: data.total || data.length,
        filters,
    };
}
