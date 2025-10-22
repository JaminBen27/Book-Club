import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Hotbar from "@/components/hotbar";
import BookCard from "@/components/book-card";
import { Grid, Box, CircularProgress } from "@mui/material";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface Book {
    key: string;
    title: string;
    author: string;
    coverid?: string | null;
}

const getID = (key: string) => key.trim().replace(/\/+$/, "").split("/").pop()!;

function LoadingSpinner() {
  return (
    <Box sx={{ minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <CircularProgress />
    </Box>
  )
}

export default function SearchResults() {
    const router = useRouter();
    const { query } = router.query; 
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      if (!query) return;
  
      const fetchResults = async () => {
        try {
          const response = await searchService({ query: query as string });
          if (response.status === 200) {
            setBooks(response.data);
            response.data.forEach((book: Book) => {
                  console.log('Book:', book);
                  console.log(`Title: ${book.title}`);
                  console.log(`Author: ${book.author}`);
                  console.log(book.coverid);
            });
            localStorage.setItem("books", JSON.stringify(response.data));
          } else {
            console.error("Search failed");
          }
        } catch (err) {
          console.error("Error fetching results:", err);
        } finally {
          setLoading(false);
        }
      };
  
      fetchResults();
    }, [query]);
  
    return (
        <>
            <Hotbar />
            {loading ? (
              <LoadingSpinner />
            ) : (
              <Box sx={{ px: 3, py: 2 }}>
                  <Grid container spacing={2}>
                      {books.map((b) => (
                          <Grid key={b.key}>
                              <BookCard
                                  title={b.title}
                                  author={b.author}
                                  coverurl={b.coverid ?? undefined}

                                  onClick={() => {
                                    sessionStorage.setItem("selectedBook", JSON.stringify(b)); // This is caching I think???
                                    router.push(`/book/${getID(b.key)}`);
                                  }}
                              />
                          </Grid>
                      ))}
                  </Grid>
              </Box>
            )}
        </>
        
      );
}
