import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Button,
  TextField,
  Typography,
  Autocomplete,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import Hotbar from "@/components/hotbar";
import WatsonButton from "@/components/watson-button";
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
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number } | null>(null);
  const [meetingSchedule, setMeetingSchedule] = useState("");
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
      }
    }
  }, [router]);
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
      isPrivate,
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

      // Get the created club data from the response
      const clubData = await response.json().catch(() => null);
      const clubId = clubData?.id || clubData?.groupId || clubData?.clubId;

      // Automatically add the creator to the club
      if (storedUsername && clubId) {
        try {
          const joinResponse = await fetch(`${API_BASE_URL}/api/groupLog/join`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: storedUsername, groupId: clubId }),
          });

          if (!joinResponse.ok && joinResponse.status !== 409) {
            // 409 means already a member, which is fine
            console.warn("Failed to automatically add creator to club, but club was created successfully");
          }
        } catch (joinErr) {
          console.error("Error adding creator to club:", joinErr);
          // Don't fail the entire creation if joining fails
        }
      }

      alert("Book club created successfully!");
      router.push("/clubs");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    }
  };

  //Gets coordinates from address entered by user
  const getCoordinates = async (address: string) => {
    if (!address.trim()) return;
    
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
    );

    const data = await response.json();

    if (data && data.length > 0) {
      const { lat, lon } = data[0];
      setCoordinates({ lat: parseFloat(lat), lon: parseFloat(lon) });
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
              label="Meeting Schedule"
              variant="outlined"
              fullWidth
              value={meetingSchedule}
              onChange={(e) => setMeetingSchedule(e.target.value)}
              required
            />

            <FormControl fullWidth required>
              <InputLabel>Public or Private</InputLabel>
              <Select
                value={isPrivate ? "private" : "public"}
                label="Public or Private"
                onChange={(e) => setIsPrivate(e.target.value === "private")}
              >
                <MenuItem value="public">Public</MenuItem>
                <MenuItem value="private">Private</MenuItem>
              </Select>
            </FormControl>

            <Button type="submit" variant="contained" color="primary">
              Create Club
            </Button>
          </Box>
          
          <Box sx={{ 
            width: "50%",
            height: 700,
            maxHeight: "80%",
            maxWidth: "80%",
            paddingBottom:10
            }}
          >
            <Box sx={{
              width: "100%",
              height: "100%",
              paddingBottom:2
            }}
            >
              <Map coords={coordinates}/>
            </Box>

            <Box>
              <TextField
                label="Location"
                variant="outlined"
                fullWidth
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onBlur={() => getCoordinates(location)}
                required
              />  
            </Box>
          </Box>
        </Box>
        <WatsonButton />
      </main>
  );
}
