import React, { useState, useEffect } from "react";
import Link from "next/link";
import Hotbar from "@/components/hotbar";
import Head from "next/head";
import { searchService } from "@/services/searchService";
import { useRouter } from "next/router";
// import {set} from "immer/src/utils/common";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Book {
    key: string;
    title: string;
    author: string;
    coverid: string;
}
const SearchComponent = () => {
    const router = useRouter();
    const [query, setQuery] = useState<string>("");
    const [book, setBook] = useState<Book[]>([]);

    // Check for authentication on mount (client-side only)
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
            }
        }
    }, [router]);

    const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
        // Press enter to complete search
        if (event.key === "Enter") {
            await handleSearch();
        }
    };
    const handleSearch = async () => {
        if (!query || query.trim() === '') {
            alert('Please enter a search query');
            return;
        }

        try {
            const response = await searchService({ query: query });

            if (response.status === 200) {
                setBook(response.data);
                response.data.forEach((book: Book) => {
                    console.log('Book:', book);
                    console.log(`Title: ${book.title}`);
                    console.log(`Author: ${book.author}`);
                    console.log(book.coverid);
                });
            } else {
                alert("Search failed, please try again.");
            }
        } catch (error) {
            console.error("Error during search:", error);
            alert("An error occurred. Please try again later.");
        }
    };
    useEffect(() => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("token");
            if (!token) {
                router.push("/login");
            }
        }
    }, [router]);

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
                    onChange={(e) => setQuery(e.target.value)}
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