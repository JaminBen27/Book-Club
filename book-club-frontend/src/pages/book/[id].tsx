import * as React from "react";
import { useRouter } from "next/router";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Container,
  Grid,
  Stack,
  Typography,
  Alert,
} from "@mui/material";
import Hotbar from "@/components/hotbar";

export default function BookPage() {
    const router = useRouter();
    const id = router.query.id as string | undefined;

    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [book, setBook] = React.useState<any | null>(null);

    React.useEffect(() => {
        if (!id) return;

        const cached = typeof window !== "undefined"
            ? sessionStorage.getItem("selectedBook")
            : null;

        if (cached) {
            try {
                const parsed = JSON.parse(cached);
                if (parsed?.key) {
                    setBook(parsed);
                    setLoading(false);
                    return;
                }
            } catch { }
        }
    }, [id]);

    if (loading) {
        return (
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Stack alignItems="center" justifyContent="center" sx={{ minHeight: 300 }}>
                    <CircularProgress />
                </Stack>

            </Container>
        );
    }

    if (error || !book) {
        return (
            <Container maxWidth="lg" sx={{ py: 6 }}>
                <Stack spacing={2} alignItems="center">
                    <Alert severity="error">{error || "Book not found."}</Alert>
                    <Button variant="outlined" onClick={() => router.back()}>Back</Button>
                </Stack>
            </Container>
        );
    }

    // ADD API FUNCTIONALITY TO FALL BACK ON.

    const title = book.title ?? "Untitled";
    const author = book.author ?? "Unknown";
    const coverid = book.coverid ?? "/placeholder.png"

    return (
        <>
        <Hotbar />
        <Container maxWidth="lg" sx={{ py: 5 }}>
            <Grid container spacing={3}>
                {/* Cover + Back */}
                <Grid>
                    <Card>
                        {/* fixed aspect for consistent sizing */}
                        <Box sx={{ position: "relative", width: "100%", aspectRatio: "3 / 4" }}>
                            <CardMedia
                                component="img"
                                image={coverid}
                                alt={`${title} cover`}
                                sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                                onError={(e) => ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")}
                                referrerPolicy="no-referrer"
                            />
                        </Box>
                    </Card>

                    <Stack direction="row" spacing={1} mt={2}>
                        <Button variant="contained" fullWidth>
                        Back
                        </Button>
                    </Stack>
                </Grid>

                {/* Details + Actions */}
                <Grid width="100%">
                    <Stack spacing={2}>
                        <Typography variant="h4" fontWeight={800} lineHeight={1.2}>
                            {title}
                        </Typography>
                        <Typography variant="subtitle1" color="text.secondary">
                            {author}
                        </Typography>

                        {/* Non-functional action buttons (UI only) */}
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                            <Button variant="contained">Add to Reading List</Button>
                            <Button variant="outlined">Add to Reading Group</Button>
                        </Stack>

                        {/* Description */}
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>Description</Typography>
                                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                                    {"Description here"}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Stack>
                </Grid>
            </Grid>
        </Container>
        </>
    );
}