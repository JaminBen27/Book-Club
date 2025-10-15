import * as React from "react";
import { Box, Card, CardActionArea, CardContent, CardMedia, Typography } from "@mui/material";

type Props = {
  title: string;
  author: string;
  coverurl?: string | null;    // example: https://covers.openlibrary.org/b/id/8153054-M.jpg
  onClick?: () => void;  // ROUTE TO DETAILS PAGE LATER
};

function normalize(u?: string | null) {
    const s = (u ?? "").trim();
    if (!s) return "/placeholder.png";

    return s.startsWith("http://") ? s.replace(/^http:\/\//, "https://") : s;
}

export default function BookCard({ title, author, coverurl, onClick }: Props) {
  const [imgSrc, setImgSrc] = React.useState<string>(normalize(coverurl));

  return (
    <Card sx={{ height: 360, width: 200, display: "flex", flexDirection: "column" }} elevation={2}>
      <CardActionArea onClick={onClick} sx={{ display: "flex", flexDirection: "column", alignItems: "stretch", height: "100%" }}>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "3 / 4",
            overflow: "hidden",
          }}
        
        >
          <CardMedia
            component="img"
            src={imgSrc}
            height="220"
            alt={`${title} cover`}
            onError={() => setImgSrc("/placeholder.png")}
            style={{ objectFit: "cover" }}
          />
        </Box>
        
        <CardContent sx={{ flexGrow: 1, width: "100%", p: 1.5 }}>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom noWrap>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap title={author}>
            {author || "Unknown author"}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
