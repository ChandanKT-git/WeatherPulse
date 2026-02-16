import { useEffect, useRef } from 'react';
import L from 'leaflet';
import './WeatherMap.css';

export default function WeatherMap({ lat, lon, name }) {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);

    useEffect(() => {
        if (!mapRef.current) return;

        // Destroy previous map if exists
        if (mapInstance.current) {
            mapInstance.current.remove();
        }

        const map = L.map(mapRef.current).setView([lat, lon], 10);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);

        L.marker([lat, lon])
            .addTo(map)
            .bindPopup(`<strong>${name}</strong><br/>Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`)
            .openPopup();

        mapInstance.current = map;

        return () => {
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, [lat, lon, name]);

    return (
        <div className="weather-map glass-card">
            <h3 className="section-title">🗺️ Location Map</h3>
            <div className="map-container" ref={mapRef} />
        </div>
    );
}
