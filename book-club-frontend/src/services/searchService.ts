const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
export async function searchService({query}: {query: string}) {
    // Add the searchQuery parameter to the URL
    const url = `${API_BASE_URL}/search?searchQuery=${encodeURIComponent(query)}`;


    const response = await fetch(url, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        throw new Error(`Error making request: ${response.status}`);
    }

    const data = await response.json();

    return {
        status: response.status,
        data: data
    };
}