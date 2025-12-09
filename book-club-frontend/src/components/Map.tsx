// src/MapView.js
"use client";
import React, { useCallback, useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Autocomplete, CircularProgress, TextField } from "@mui/material";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

interface Coordinates {
  lat: number;
  lon: number;
}

interface LocSelect {
  label: string;
  coords: Coordinates;
}

interface MapProps {
  coords: Coordinates | null;
  onSelectLocation?: (selection: LocSelect) => void;
  showSearch?: boolean;
}

const toUrl = (asset: string | { src: string }) =>
  typeof asset === "string" ? asset : asset.src;

const defaultIcon = L.icon({
  iconRetinaUrl: toUrl(markerIcon2x),
  iconUrl: toUrl(markerIcon),
  shadowUrl: toUrl(markerShadow),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const fallbackCenter: [number, number] = [72, -74];

function ChangeLoc({ coords }: { coords: Coordinates | null }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView([coords.lat, coords.lon], 13);
    }
  }, [coords, map]);
  return null;
}

export default function MapView({ coords, onSelectLocation, showSearch = true }: MapProps) {
  const [localCoords, setLocalCoords] = useState<Coordinates | null>(coords);
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState<LocSelect[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLocalCoords(coords);
  }, [coords]);

  const hasCoords = Boolean(localCoords && !isNaN(localCoords.lat) && !isNaN(localCoords.lon));

  const searchLocations = useCallback(async (search: string) => {
    if (!search.trim()) {
      setOptions([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&q=${encodeURIComponent(search)}`,
        {
          headers: {
            "Accept-Language": "en",
            "User-Agent": "BookClubMap/1.0 (student project)",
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
      setOptions(normalized);
      setError(null);
    } catch {
      setError("Autocomplete unavailable right now.");
      setOptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      void searchLocations(query);
    }, 350);
    return () => clearTimeout(id);
  }, [query, searchLocations]);

  const handleSelect = (selection: LocSelect | string | null) => {
    if (!selection || typeof selection === "string") return;
    setLocalCoords(selection.coords);
    onSelectLocation?.(selection);
    setQuery(selection.label);
    setOptions([]);
  };

  const markerCoords = hasCoords ? ([localCoords!.lat, localCoords!.lon] as [number, number]) : null;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {showSearch && (
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            width: "90%",
            maxWidth: 420,
          }}
        >
          <Autocomplete
            fullWidth
            freeSolo
            size="small"
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            options={options}
            loading={loading}
            inputValue={query}
            filterOptions={(x) => x}
            onInputChange={(_, value) => setQuery(value)}
            onChange={(_, value) => handleSelect(value)}
            getOptionLabel={(option) => (typeof option === "string" ? option : option.label)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Search for a place or address"
                variant="outlined"
                error={!!error}
                helperText={error || " "}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading ? <CircularProgress color="inherit" size={18} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
          />
        </div>
      )}
      <MapContainer
        center={markerCoords ?? fallbackCenter}
        zoom={13}
        style={{ height: "100%", width: "100%", padding: 10 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">
          OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {markerCoords && (
          <>
            <ChangeLoc coords={localCoords} />
            <Marker position={markerCoords} icon={defaultIcon}>
              <Popup>Meeting Location</Popup>
            </Marker>
          </>
        )}
      </MapContainer>
    </div>
  );
}
