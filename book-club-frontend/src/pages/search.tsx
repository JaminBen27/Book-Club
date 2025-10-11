import React, { useState } from "react";
import {loginUser} from "@/services/loginService";
import Link from "next/link";
import {Button, Card} from "@mui/material";
import {searchService} from "@/services/searchService";
import Hotbar from "@/components/hotbar";
import Head from "next/head";
import { useRouter } from "next/router";

interface Book {
    key: string;
    title: string;
    author: string;
    coverid: string;
}

const SearchComponent = () => {
    const [query, setquery] = useState<string>("");
    const [book, setBooks] = useState<Book[]>([]);
    const router = useRouter();

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            await handleSearch();
        }
    };

    const handleSearch = async () => {

        // Check if query is empty
        if (!query || query.trim() === '') {
            alert('Please enter a search query');
            return;
        }

        router.push(`/search-results?query=${encodeURIComponent(query)}`);

        // try {
        //     //console.log('Searching for:', query);
        //     //console.log('Full URL will be:', `http://localhost:8080/search?searchQuery=${encodeURIComponent(query)}`);

        //     const response = await searchService({query: query});

        //     if (response.status === 200) {
        //         //console.log('Search results:', response.data);
        //         setBooks(response.data);
        //         response.data.forEach((book: Book) => {
        //             console.log('Book:', book);
        //             console.log(`Title: ${book.title}, Author: ${book.author}`);
        //             console.log(`Author: ${book.author}`);
        //             console.log(book.coverid);
        //         });

        //     } else {
        //         alert("Search failed, please try again.");
        //     }
        // } catch (error) {
        //     console.error("Error during search:", error);
        //     alert("An error occurred. Please try again later.");
        // }
    };

    // State to hold the search query


    // Filtered list based on the search query
    // const filteredItems = items.filter((item) =>
    //     item.name.toLowerCase().includes(query.toLowerCase())
    // );

    return (
        <>
            <Head>
                <title>Search</title>
            </Head>
            <Hotbar />
            <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
                <h1>Search Bar Example</h1>
                {/* Search input */}
                <input
                    type="text"
                    onKeyDown={handleKeyDown}
                    placeholder="Search..."
                    value={query}
                    onChange={(e) => setquery(e.target.value)}
                    style={{
                        padding: "10px",
                        width: "300px",
                        fontSize: "16px",
                        marginBottom: "20px",
                    }}
                />
                <div>
                    <h1>Results </h1>
                    {book.map((book) => (
                        <><h2>{book.title} </h2>
                            <h2>{book.author} </h2>
                            <h2>{book.coverid}</h2></>

                ))};

                </div>
            </div>
        </>
        
    );
};
export default SearchComponent;

