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

interface LocationOption {
  label: string;
  coords: { lat: number; lon: number };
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
  const [locationOptions, setLocationOptions] = useState<LocationOption[]>([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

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
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setError(message);
    }
  };

  const handleMapLocationSelect = (selection: { label: string; coords: { lat: number; lon: number } }) => {
    setCoordinates(selection.coords);
    setLocation(selection.label);
  };

  const searchLocations = React.useCallback(async (query: string) => {
    if (!query.trim()) {
      setLocationOptions([]);
      return;
    }

    setLocationLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(query)}`,
        {
          headers: {
            "Accept-Language": "en",
            "User-Agent": "BookClubLocation/1.0 (student project)",
          },
        },
      );
      if (!response.ok) {
        throw new Error("Search failed");
      }
      const data: Array<{ display_name: string; lat: string; lon: string }> = await response.json();
      const normalized = (data || []).map((place) => ({
        label: place.display_name,
        coords: { lat: parseFloat(place.lat), lon: parseFloat(place.lon) },
      }));
      setLocationOptions(normalized);
      setLocationError(null);
    } catch {
      setLocationError("Location autocomplete unavailable right now.");
      setLocationOptions([]);
    } finally {
      setLocationLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void searchLocations(location);
    }, 300);
    return () => clearTimeout(id);
  }, [location, searchLocations]);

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
              <Map coords={coordinates} onSelectLocation={handleMapLocationSelect} showSearch={false}/>
            </Box>

            <Box>
              <Autocomplete
                freeSolo
                options={locationOptions}
                filterOptions={(x) => x}
                inputValue={location}
                value={null}
                onInputChange={(_, value) => setLocation(value)}
                onChange={(_, value) => {
                  if (value && typeof value !== "string") {
                    setLocation(value.label);
                    setCoordinates(value.coords);
                  }
                }}
                getOptionLabel={(option) => (typeof option === "string" ? option : option.label)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Location"
                    variant="outlined"
                    fullWidth
                    required
                    error={!!locationError}
                    helperText={locationError || " "}
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {locationLoading ? <CircularProgress color="inherit" size={18} /> : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
              />
            </Box>
          </Box>
        </Box>
        <WatsonButton />
      </main>
  );
}
