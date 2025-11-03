// src/MapView.js
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

'use client';

export default function MapView() {
    const pos: [number, number] = [40.7128, -74.006];

    return (
        <MapContainer
            center={pos}
            zoom={13}
            style={{ height: "100vh", width: "100%" }}  // full screen
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">
                OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={pos}>
                <Popup>
                    Test Point
                </Popup>
            </Marker>
        </MapContainer>
    );
}
