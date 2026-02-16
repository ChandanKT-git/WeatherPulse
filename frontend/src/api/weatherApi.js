const API_BASE = '/api';

// ─── Weather API Methods ────────────────────────────────────────
export async function fetchCurrentWeather(query) {
    const res = await fetch(`${API_BASE}/weather/current?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.message || 'Failed to fetch weather');
    return data;
}

export async function fetchCurrentWeatherByCoords(lat, lon) {
    const res = await fetch(`${API_BASE}/weather/current?lat=${lat}&lon=${lon}`);
    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.message || 'Failed to fetch weather');
    return data;
}

export async function fetchForecast(query) {
    const res = await fetch(`${API_BASE}/weather/forecast?q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.message || 'Failed to fetch forecast');
    return data;
}

export async function fetchForecastByCoords(lat, lon) {
    const res = await fetch(`${API_BASE}/weather/forecast?lat=${lat}&lon=${lon}`);
    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.message || 'Failed to fetch forecast');
    return data;
}

// ─── YouTube & Wiki ─────────────────────────────────────────────
export async function fetchYouTube(location) {
    const res = await fetch(`${API_BASE}/weather/youtube?q=${encodeURIComponent(location)}`);
    return res.json();
}

export async function fetchWiki(location) {
    const res = await fetch(`${API_BASE}/weather/wiki?q=${encodeURIComponent(location)}`);
    return res.json();
}

// ─── CRUD Methods ───────────────────────────────────────────────
export async function saveQuery(data) {
    const res = await fetch(`${API_BASE}/weather/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.message || 'Failed to save query');
    return json;
}

export async function getQueries() {
    const res = await fetch(`${API_BASE}/weather/queries`);
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.message || 'Failed to fetch queries');
    return json;
}

export async function updateQuery(id, data) {
    const res = await fetch(`${API_BASE}/weather/queries/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.message || 'Failed to update query');
    return json;
}

export async function deleteQuery(id) {
    const res = await fetch(`${API_BASE}/weather/queries/${id}`, {
        method: 'DELETE',
    });
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.message || 'Failed to delete query');
    return json;
}

// ─── Export Methods ─────────────────────────────────────────────
export function downloadExport(format) {
    const link = document.createElement('a');
    link.href = `${API_BASE}/export/${format}`;
    link.download = `weather_data.${format === 'markdown' ? 'md' : format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
