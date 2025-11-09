const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface Message {
    id: number;
    clubId: number;
    senderUsername: string;
    content: string;
    createdAt: string;
}

export interface SendMessageRequest {
    clubId: number;
    senderUsername: string;
    content: string;
}

/**
 * Send a message to a book club
 */
export async function sendMessage(request: SendMessageRequest): Promise<Message> {
    const response = await fetch(`${API_BASE_URL}/api/messages/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
    });

    if (!response.ok) {
        throw new Error(`Failed to send message: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get all messages for a book club
 */
export async function getMessagesForClub(clubId: number): Promise<Message[]> {
    const response = await fetch(`${API_BASE_URL}/api/messages/club/${clubId}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch messages: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get recent messages for a book club (newest first)
 */
export async function getRecentMessagesForClub(clubId: number): Promise<Message[]> {
    const response = await fetch(`${API_BASE_URL}/api/messages/club/${clubId}/recent`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch recent messages: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

