import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Button,
  TextField,
  Typography,
  Autocomplete,
  CircularProgress,
} from "@mui/material";

interface BookOption {
  id: number;
  title: string;
}

export default function CreateClubPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [schedule, setSchedule] = useState("");
  const [error, setError] = useState<string>("");


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !location.trim() || !schedule.trim()) {
      setError("Please fill out all required fields.");
      return;
    }

    const clubPayload = {
      name,
      description,
      location,
      schedule
    };

    try {
      const response = await fetch("http://localhost:8080/create/bookClub", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clubPayload),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Failed to create club (${response.status})`);
      }

      alert("Book club created successfully!");
      router.push("/clubs");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 700,
        margin: "0 auto",
        padding: 4,
        display: "flex",
        flexDirection: "column",
        gap: 3,
        color: "white",
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        Create a Book Club
      </Typography>

      {error && (
        <Typography color="error" variant="body1">
          {error}
        </Typography>
      )}

      <TextField
        label="Club Name"
        variant="outlined"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <TextField
        label="Description"
        variant="outlined"
        fullWidth
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

    <TextField
        label="Location"
        variant="outlined"
        fullWidth
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        required
      />   
      <TextField
        label="Schedule"
        variant="outlined"
        fullWidth
        value={schedule}
        onChange={(e) => setSchedule(e.target.value)}
        required
      />

      <Button type="submit" variant="contained" color="primary">
        Create Club
      </Button>
    </Box>
  );
}
