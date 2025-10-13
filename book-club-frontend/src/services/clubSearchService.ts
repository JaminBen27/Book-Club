import { BookClub, mockBookClubs } from '@/data/mockClubs';

export interface ClubSearchFilters {
    query?: string;
    genre?: string;
    location?: string;
    size?: string;
    meetingFrequency?: string;
    isOnline?: boolean;
    isInPerson?: boolean;
    tags?: string[];
    maxMembers?: number;
    minMembers?: number;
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
            club.organizer.toLowerCase().includes(query) ||
            club.currentBook?.toLowerCase().includes(query) ||
            club.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }

    if (filters.genre) {
        filteredClubs = filteredClubs.filter(club => club.genre === filters.genre);
    }
    if (filters.location) {
        filteredClubs = filteredClubs.filter(club => 
            club.location.toLowerCase().includes(filters.location!.toLowerCase())
        );
    }
    if (filters.size) {
        filteredClubs = filteredClubs.filter(club => club.size === filters.size);
    }
    if (filters.meetingFrequency) {
        filteredClubs = filteredClubs.filter(club => club.meetingFrequency === filters.meetingFrequency);
    }
    if (filters.isOnline !== undefined) {
        filteredClubs = filteredClubs.filter(club => club.isOnline === filters.isOnline);
    }
    if (filters.isInPerson !== undefined) {
        filteredClubs = filteredClubs.filter(club => club.isInPerson === filters.isInPerson);
    }
    if (filters.maxMembers !== undefined) {
        filteredClubs = filteredClubs.filter(club => club.maxMembers <= filters.maxMembers!);
    }
    if (filters.minMembers !== undefined) {
        filteredClubs = filteredClubs.filter(club => club.memberCount >= filters.minMembers!);
    }
    if (filters.tags && filters.tags.length > 0) {
        filteredClubs = filteredClubs.filter(club => 
            filters.tags!.some(tag => club.tags.includes(tag))
        );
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
    const genres = [...new Set(mockBookClubs.map(club => club.genre))];
    const locations = [...new Set(mockBookClubs.map(club => club.location))];
    const sizes = [...new Set(mockBookClubs.map(club => club.size))];
    const meetingFrequencies = [...new Set(mockBookClubs.map(club => club.meetingFrequency))];
    const allTags = [...new Set(mockBookClubs.flatMap(club => club.tags))];

    return {
        genres,
        locations,
        sizes,
        meetingFrequencies,
        tags: allTags
    };
}
