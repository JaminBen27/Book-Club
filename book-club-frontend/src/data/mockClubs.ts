export interface BookClub {
    id: string;
    name: string;
    description: string;
    location: string;
    genre: string;
    size: 'small' | 'medium' | 'large';
    memberCount: number;
    maxMembers: number;
    meetingFrequency: 'weekly' | 'bi-weekly' | 'monthly';
    meetingDay: string;
    meetingTime: string;
    isOnline: boolean;
    isInPerson: boolean;
    tags: string[];
    createdDate: string;
    organizer: string;
    currentBook?: string;
    nextMeeting?: string;
}

export const mockBookClubs: BookClub[] = [
    {
        id: '1',
        name: 'Mystery Lovers United',
        description: 'A group for mystery and thriller enthusiasts. We read one book per month and discuss plot twists, character development, and red herrings.',
        location: 'Seattle, WA',
        genre: 'Mystery',
        size: 'medium',
        memberCount: 12,
        maxMembers: 20,
        meetingFrequency: 'monthly',
        meetingDay: 'First Saturday',
        meetingTime: '2:00 PM',
        isOnline: false,
        isInPerson: true,
        tags: ['mystery', 'thriller', 'crime', 'detective'],
        createdDate: '2024-01-15',
        organizer: 'Sarah Johnson',
        currentBook: 'The Silent Patient',
        nextMeeting: '2024-12-07'
    },
    {
        id: '2',
        name: 'Sci-Fi Explorers',
        description: 'Exploring the vast universe of science fiction literature. From classic Asimov to modern space operas.',
        location: 'Online',
        genre: 'Science Fiction',
        size: 'large',
        memberCount: 45,
        maxMembers: 50,
        meetingFrequency: 'bi-weekly',
        meetingDay: 'Every other Tuesday',
        meetingTime: '7:00 PM',
        isOnline: true,
        isInPerson: false,
        tags: ['sci-fi', 'space', 'technology', 'future'],
        createdDate: '2023-11-20',
        organizer: 'Mike Chen',
        currentBook: 'Dune',
        nextMeeting: '2024-12-10'
    },
    {
        id: '3',
        name: 'Romance Readers Circle',
        description: 'A cozy group for romance novel lovers. We read contemporary and historical romance, sharing our favorite tropes and swoon-worthy moments.',
        location: 'Portland, OR',
        genre: 'Romance',
        size: 'small',
        memberCount: 8,
        maxMembers: 12,
        meetingFrequency: 'weekly',
        meetingDay: 'Thursday',
        meetingTime: '6:30 PM',
        isOnline: false,
        isInPerson: true,
        tags: ['romance', 'contemporary', 'historical', 'love'],
        createdDate: '2024-03-10',
        organizer: 'Emma Davis',
        currentBook: 'The Seven Husbands of Evelyn Hugo',
        nextMeeting: '2024-12-05'
    },
    {
        id: '4',
        name: 'Fantasy Quest',
        description: 'Embark on epic adventures through fantasy worlds. We read everything from Tolkien to modern fantasy series.',
        location: 'Austin, TX',
        genre: 'Fantasy',
        size: 'medium',
        memberCount: 18,
        maxMembers: 25,
        meetingFrequency: 'monthly',
        meetingDay: 'Last Sunday',
        meetingTime: '3:00 PM',
        isOnline: false,
        isInPerson: true,
        tags: ['fantasy', 'magic', 'dragons', 'adventure'],
        createdDate: '2023-09-05',
        organizer: 'Alex Rodriguez',
        currentBook: 'The Name of the Wind',
        nextMeeting: '2024-12-29'
    },
    {
        id: '5',
        name: 'Classic Literature Society',
        description: 'Diving deep into the classics. We read and analyze timeless works of literature from various periods.',
        location: 'Online',
        genre: 'Classics',
        size: 'medium',
        memberCount: 15,
        maxMembers: 20,
        meetingFrequency: 'bi-weekly',
        meetingDay: 'Alternating Wednesdays',
        meetingTime: '8:00 PM',
        isOnline: true,
        isInPerson: false,
        tags: ['classics', 'literature', 'analysis', 'timeless'],
        createdDate: '2024-02-14',
        organizer: 'Dr. Patricia Williams',
        currentBook: 'Pride and Prejudice',
        nextMeeting: '2024-12-11'
    }
];

export const mockFilters = {
    genres: ['Mystery', 'Science Fiction', 'Romance', 'Fantasy', 'Classics', 'Young Adult', 'Non-Fiction', 'Horror', 'Poetry', 'Business'],
    locations: ['Seattle, WA', 'Portland, OR', 'Austin, TX', 'Denver, CO', 'Chicago, IL', 'San Francisco, CA', 'Online'],
    sizes: ['small', 'medium', 'large'],
    meetingFrequencies: ['weekly', 'bi-weekly', 'monthly'],
    meetingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'First Saturday', 'Last Sunday', 'Alternating Wednesdays', 'Every other Tuesday', 'Every other Friday', 'Second Saturday'],
    tags: ['mystery', 'thriller', 'crime', 'detective', 'sci-fi', 'space', 'technology', 'future', 'romance', 'contemporary', 'historical', 'love', 'fantasy', 'magic', 'dragons', 'adventure', 'classics', 'literature', 'analysis', 'timeless', 'young-adult', 'teen', 'coming-of-age', 'diverse', 'non-fiction', 'biography', 'history', 'memoir', 'horror', 'supernatural', 'scary', 'poetry', 'literary', 'experimental', 'artistic', 'business', 'productivity', 'self-help', 'entrepreneurship']
};
