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
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import Hotbar from "@/components/hotbar";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

interface BookOption {
  id: number;
  title: string;
}

const Map = dynamic(() => import("@/components/Map"), { ssr: false});

export default function CreateClubPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [meetingSchedule, setMeetingSchedule] = useState("");
  const [error, setError] = useState<string>("");


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !description.trim() || !location.trim() || !meetingSchedule.trim()) {
      setError("Please fill out all required fields.");
      return;
    }
    const storedUsername = localStorage.getItem("username");

    const clubPayload = {
      name,
      ownerName: storedUsername,
      description,
      location,
      meetingSchedule,
    };
    console.log("Sending payload:", clubPayload);


    try {
      const response = await fetch(`${API_BASE_URL}/create/bookClub`, {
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
      <main>
        <Hotbar />
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            gap: 4,
            padding: 4,
          }}
        >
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
              label="Meeting Schedule"
              variant="outlined"
              fullWidth
              value={meetingSchedule}
              onChange={(e) => setMeetingSchedule(e.target.value)}
              required
            />

            <Button type="submit" variant="contained" color="primary">
              Create Club
            </Button>
          </Box>
          
          <Box sx={{ 
            flex: 1,
            width: 700,
            height: 300,
            maxHeight: "80%",
            maxWidth: "50%"
            }}
          >
            <Map/>
          </Box>






        </Box>
      </main>
  );
}
