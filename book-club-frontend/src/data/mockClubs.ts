export interface BookClub {
    id: string;
    name: string;
    description: string;
    location: string;
    memberCount: number;
    meetingFrequency: 'weekly' | 'bi-weekly' | 'monthly';
    meetingDay: string;
    meetingTime: string;
    currentBook?: string;
}

export const mockBookClubs: BookClub[] = [
    {
        id: '1',
        name: 'Mystery Lovers United',
        description: 'A group for mystery and thriller enthusiasts. We read one book per month and discuss plot twists, character development, and red herrings.',
        location: 'Seattle, WA',
        memberCount: 12,
        meetingFrequency: 'monthly',
        meetingDay: 'First Saturday',
        meetingTime: '2:00 PM',
        currentBook: 'The Silent Patient'
    },
    {
        id: '2',
        name: 'Sci-Fi Explorers',
        description: 'Exploring the vast universe of science fiction literature. From classic Asimov to modern space operas.',
        location: 'Online',
        memberCount: 45,
        meetingFrequency: 'bi-weekly',
        meetingDay: 'Every other Tuesday',
        meetingTime: '7:00 PM',
        currentBook: 'Dune'
    },
    {
        id: '3',
        name: 'Romance Readers Circle',
        description: 'A cozy group for romance novel lovers. We read contemporary and historical romance, sharing our favorite tropes and swoon-worthy moments.',
        location: 'Portland, OR',
        memberCount: 8,
        meetingFrequency: 'weekly',
        meetingDay: 'Thursday',
        meetingTime: '6:30 PM',
        currentBook: 'The Seven Husbands of Evelyn Hugo'
    },
    {
        id: '4',
        name: 'Fantasy Quest',
        description: 'Embark on epic adventures through fantasy worlds. We read everything from Tolkien to modern fantasy series.',
        location: 'Austin, TX',
        memberCount: 18,
        meetingFrequency: 'monthly',
        meetingDay: 'Last Sunday',
        meetingTime: '3:00 PM',
        currentBook: 'The Name of the Wind'
    },
    {
        id: '5',
        name: 'Classic Literature Society',
        description: 'Diving deep into the classics. We read and analyze timeless works of literature from various periods.',
        location: 'Online',
        memberCount: 15,
        meetingFrequency: 'bi-weekly',
        meetingDay: 'Alternating Wednesdays',
        meetingTime: '8:00 PM',
        currentBook: 'Pride and Prejudice'
    }
];

export const mockFilters = {
    locations: ['Seattle, WA', 'Portland, OR', 'Austin, TX', 'Denver, CO', 'Chicago, IL', 'San Francisco, CA', 'Online'],
    meetingFrequencies: ['weekly', 'bi-weekly', 'monthly'],
    meetingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'First Saturday', 'Last Sunday', 'Alternating Wednesdays', 'Every other Tuesday', 'Every other Friday', 'Second Saturday']
};
