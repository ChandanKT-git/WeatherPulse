import { useState } from 'react';
import './SearchBar.css';

export default function SearchBar({ onSearch, onGeolocate, onSave, hasWeather, saveStatus }) {
    const [query, setQuery] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [geoLoading, setGeoLoading] = useState(false);
    const [geoError, setGeoError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    const handleGeolocate = () => {
        if (!navigator.geolocation) {
            setGeoError('Geolocation is not supported by your browser');
            return;
        }
        setGeoLoading(true);
        setGeoError('');
        navigator.geolocation.getCurrentPosition(
            (position) => {
                onGeolocate(position.coords.latitude, position.coords.longitude);
                setGeoLoading(false);
            },
            (err) => {
                setGeoError(`Location access denied: ${err.message}`);
                setGeoLoading(false);
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    };

    const handleSave = () => {
        if (!dateFrom || !dateTo) return;
        onSave(dateFrom, dateTo);
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="search-section glass-card animate-fade-in-up">
            <form className="search-form" onSubmit={handleSubmit}>
                <div className="search-input-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        className="search-input"
                        type="text"
                        placeholder="Search city, zip code, landmark, or coordinates (lat,lon)..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary search-btn" type="submit" disabled={!query.trim()}>
                    Search
                </button>
                <button
                    className="btn btn-secondary geo-btn"
                    type="button"
                    onClick={handleGeolocate}
                    disabled={geoLoading}
                >
                    {geoLoading ? '⏳' : '📍'} {geoLoading ? 'Locating...' : 'My Location'}
                </button>
            </form>

            {geoError && <p className="geo-error">⚠️ {geoError}</p>}

            {hasWeather && (
                <div className="save-section">
                    <div className="save-dates">
                        <div className="date-field">
                            <label>From</label>
                            <input
                                className="input date-input"
                                type="date"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                                max={dateTo || undefined}
                            />
                        </div>
                        <div className="date-field">
                            <label>To</label>
                            <input
                                className="input date-input"
                                type="date"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                                min={dateFrom || undefined}
                            />
                        </div>
                        <button
                            className="btn btn-primary save-btn"
                            type="button"
                            onClick={handleSave}
                            disabled={!dateFrom || !dateTo}
                        >
                            💾 Save to Database
                        </button>
                    </div>
                    {saveStatus && <p className="save-status">{saveStatus}</p>}
                </div>
            )}
        </div>
    );
}
