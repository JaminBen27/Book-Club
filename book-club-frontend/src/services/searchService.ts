export async function searchService({query}: {query: string}) {
    // Add the searchQuery parameter to the URL
    const url = `http://localhost:8080/search?searchQuery=${encodeURIComponent(query)}`;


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