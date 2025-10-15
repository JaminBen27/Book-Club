import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { searchService } from "@/services/searchService";
import Hotbar from "@/components/hotbar";
import BookCard from "@/components/book-card";
import { Grid, Box, CircularProgress } from "@mui/material";

interface Book {
    key: string;
    title: string;
    author: string;
    coverid?: string | null;
}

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
                                  // onClick={() => router.push(`/book/${b.key}`)}   REDIRECT TO BOOK INFO
                              />
                          </Grid>
                      ))}
                  </Grid>
              </Box>
            )}
        </>
        
      );
}
