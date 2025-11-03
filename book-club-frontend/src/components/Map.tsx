// src/MapView.js
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

<<<<<<< HEAD
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});
=======
'use client';

export default function MapView() {
    const pos: [number, number] = [40.7128, -74.006];
>>>>>>> 5d91321dfc807b8585d411e60438bdb630b4d30c

interface Coordinates {
    lat: number;
    lon: number;
}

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
  const defaultLoc = [72.0, -74.0]; // fallback if no coords yet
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
          <Marker position={[coords.lat, coords.lon]}>
            <Popup>Meeting Location</Popup>
          </Marker>
        </>
      )}
    </MapContainer>
  );
}
