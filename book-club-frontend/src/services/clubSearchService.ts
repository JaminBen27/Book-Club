import { BookClub, mockBookClubs } from '@/data/mockClubs';

export interface ClubSearchFilters {
    query?: string;
    location?: string;
    meetingFrequency?: string;
}

export interface ClubSearchResponse {
    status: number;
    data: BookClub[];
    total: number;
    filters: ClubSearchFilters;
}


export async function clubSearchService(filters: ClubSearchFilters = {}): Promise<ClubSearchResponse> {


    let filteredClubs = [...mockBookClubs];

    // Apply text search
    if (filters.query && filters.query.trim() !== '') {
        const query = filters.query.toLowerCase();
        filteredClubs = filteredClubs.filter(club => 
            club.name.toLowerCase().includes(query) ||
            club.description.toLowerCase().includes(query) ||
            club.currentBook?.toLowerCase().includes(query)
        );
    }

    if (filters.location) {
        filteredClubs = filteredClubs.filter(club => 
            club.location.toLowerCase().includes(filters.location!.toLowerCase())
        );
    }
    if (filters.meetingFrequency) {
        filteredClubs = filteredClubs.filter(club => club.meetingFrequency === filters.meetingFrequency);
    }


    return {
        status: 200,
        data: filteredClubs,
        total: filteredClubs.length,
        filters
    };
}

// Helper function to get available filter options
export function getFilterOptions() {
    const locations = [...new Set(mockBookClubs.map(club => club.location))];
    const meetingFrequencies = [...new Set(mockBookClubs.map(club => club.meetingFrequency))];

    return {
        locations,
        meetingFrequencies
    };
}
