// src/MapView.js
'use client';
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

interface Coordinates {
    lat: number;
    lon: number;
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

function ChangeLoc({ coords }: { coords: Coordinates | null}) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView([coords.lat, coords.lon], 13);
    }
  }, [coords, map]);
  return null;
}

export default function MapView({ coords }: { coords: Coordinates | null}) {
  const hasCoords = coords && !isNaN(coords.lat) && !isNaN(coords.lon);

  return (
    <MapContainer
      center={hasCoords ? ([coords!.lat, coords!.lon] as [number, number]) : ([72, -74] as [number, number])}
      zoom={13}
      style={{ height: "100%", width: "100%", padding: 10 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">
        OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {hasCoords && (
        <>
          <ChangeLoc coords={coords} />
          <Marker position={[coords.lat, coords.lon]} icon={defaultIcon}>
            <Popup>Meeting Location</Popup>
          </Marker>
        </>
      )}
    </MapContainer>
  );
}
