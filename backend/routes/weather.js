const express = require('express');
const router = express.Router();
const WeatherQuery = require('../models/WeatherQuery');
const { validateLocation, validateCoordinates, validateDateRange } = require('../utils/validators');

const OPENWEATHER_BASE = 'https://api.openweathermap.org/data/2.5';
const OPENWEATHER_GEO = 'https://api.openweathermap.org/geo/1.0';

// Helper: fetch from OpenWeatherMap
async function owmFetch(url) {
    const res = await fetch(url);
    const data = await res.json();
    if (data.cod && data.cod !== 200 && data.cod !== '200') {
        const err = new Error(data.message || 'Weather API error');
        err.statusCode = parseInt(data.cod) || 400;
        throw err;
    }
    return data;
}

// ─── GET /api/weather/current ───────────────────────────────────────────────
// Accepts: ?q=city  OR  ?zip=12345  OR  ?lat=xx&lon=yy
router.get('/current', async (req, res, next) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey || apiKey === 'your_api_key_here') {
            const err = new Error('OpenWeatherMap API key is not configured. Please set OPENWEATHER_API_KEY in your .env file.');
            err.statusCode = 500;
            throw err;
        }

        let url;
        const { q, zip, lat, lon } = req.query;

        if (lat && lon) {
            const coordValidation = validateCoordinates(lat, lon);
            if (!coordValidation.valid) {
                const err = new Error(coordValidation.message);
                err.statusCode = 400;
                throw err;
            }
            url = `${OPENWEATHER_BASE}/weather?lat=${coordValidation.latitude}&lon=${coordValidation.longitude}&appid=${apiKey}&units=metric`;
        } else if (zip) {
            url = `${OPENWEATHER_BASE}/weather?zip=${encodeURIComponent(zip)}&appid=${apiKey}&units=metric`;
        } else if (q) {
            const locValidation = validateLocation(q);
            if (!locValidation.valid) {
                const err = new Error(locValidation.message);
                err.statusCode = 400;
                throw err;
            }
            url = `${OPENWEATHER_BASE}/weather?q=${encodeURIComponent(locValidation.value)}&appid=${apiKey}&units=metric`;
        } else {
            const err = new Error('Please provide a location: ?q=city, ?zip=12345, or ?lat=xx&lon=yy');
            err.statusCode = 400;
            throw err;
        }

        const data = await owmFetch(url);
        res.json(data);
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/weather/forecast ──────────────────────────────────────────────
router.get('/forecast', async (req, res, next) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        if (!apiKey || apiKey === 'your_api_key_here') {
            const err = new Error('OpenWeatherMap API key is not configured.');
            err.statusCode = 500;
            throw err;
        }

        let url;
        const { q, zip, lat, lon } = req.query;

        if (lat && lon) {
            const coordValidation = validateCoordinates(lat, lon);
            if (!coordValidation.valid) {
                const err = new Error(coordValidation.message);
                err.statusCode = 400;
                throw err;
            }
            url = `${OPENWEATHER_BASE}/forecast?lat=${coordValidation.latitude}&lon=${coordValidation.longitude}&appid=${apiKey}&units=metric`;
        } else if (zip) {
            url = `${OPENWEATHER_BASE}/forecast?zip=${encodeURIComponent(zip)}&appid=${apiKey}&units=metric`;
        } else if (q) {
            const locValidation = validateLocation(q);
            if (!locValidation.valid) {
                const err = new Error(locValidation.message);
                err.statusCode = 400;
                throw err;
            }
            url = `${OPENWEATHER_BASE}/forecast?q=${encodeURIComponent(locValidation.value)}&appid=${apiKey}&units=metric`;
        } else {
            const err = new Error('Please provide a location for forecast.');
            err.statusCode = 400;
            throw err;
        }

        const data = await owmFetch(url);
        res.json(data);
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/weather/geocode ───────────────────────────────────────────────
// Geocode a location name → lat/lon
router.get('/geocode', async (req, res, next) => {
    try {
        const apiKey = process.env.OPENWEATHER_API_KEY;
        const { q } = req.query;
        if (!q) {
            const err = new Error('Please provide a location to geocode (?q=...)');
            err.statusCode = 400;
            throw err;
        }
        const url = `${OPENWEATHER_GEO}/direct?q=${encodeURIComponent(q)}&limit=5&appid=${apiKey}`;
        const geoRes = await fetch(url);
        const data = await geoRes.json();
        res.json(data);
    } catch (error) {
        next(error);
    }
});

// ─── CRUD: POST /api/weather/queries ────────────────────────────────────────
// CREATE a saved weather query
router.post('/queries', async (req, res, next) => {
    try {
        const { location, latitude, longitude, dateFrom, dateTo, temperature,
            feelsLike, tempMin, tempMax, description, icon, humidity,
            windSpeed, pressure, weatherData } = req.body;

        // Validate location
        const locValidation = validateLocation(location);
        if (!locValidation.valid) {
            const err = new Error(locValidation.message);
            err.statusCode = 400;
            throw err;
        }

        // Validate date range
        const dateValidation = validateDateRange(dateFrom, dateTo);
        if (!dateValidation.valid) {
            const err = new Error(dateValidation.message);
            err.statusCode = 400;
            throw err;
        }

        // Validate coordinates if provided
        if (latitude !== undefined && longitude !== undefined && latitude !== null && longitude !== null) {
            const coordValidation = validateCoordinates(latitude, longitude);
            if (!coordValidation.valid) {
                const err = new Error(coordValidation.message);
                err.statusCode = 400;
                throw err;
            }
        }

        const query = await WeatherQuery.create({
            location: locValidation.value,
            latitude: latitude || null,
            longitude: longitude || null,
            dateFrom: dateValidation.dateFrom,
            dateTo: dateValidation.dateTo,
            temperature: temperature || null,
            feelsLike: feelsLike || null,
            tempMin: tempMin || null,
            tempMax: tempMax || null,
            description: description || '',
            icon: icon || '',
            humidity: humidity || null,
            windSpeed: windSpeed || null,
            pressure: pressure || null,
            weatherData: weatherData || {},
        });

        res.status(201).json({ success: true, data: query });
    } catch (error) {
        next(error);
    }
});

// ─── CRUD: GET /api/weather/queries ─────────────────────────────────────────
// READ all saved queries
router.get('/queries', async (req, res, next) => {
    try {
        const queries = await WeatherQuery.find().sort({ createdAt: -1 });
        res.json({ success: true, count: queries.length, data: queries });
    } catch (error) {
        next(error);
    }
});

// ─── CRUD: GET /api/weather/queries/:id ─────────────────────────────────────
// READ single query
router.get('/queries/:id', async (req, res, next) => {
    try {
        const query = await WeatherQuery.findById(req.params.id);
        if (!query) {
            const err = new Error('Weather query not found');
            err.statusCode = 404;
            throw err;
        }
        res.json({ success: true, data: query });
    } catch (error) {
        next(error);
    }
});

// ─── CRUD: PUT /api/weather/queries/:id ─────────────────────────────────────
// UPDATE a saved query
router.put('/queries/:id', async (req, res, next) => {
    try {
        const existing = await WeatherQuery.findById(req.params.id);
        if (!existing) {
            const err = new Error('Weather query not found');
            err.statusCode = 404;
            throw err;
        }

        const { location, dateFrom, dateTo, latitude, longitude } = req.body;

        // Validate location if being updated
        if (location !== undefined) {
            const locValidation = validateLocation(location);
            if (!locValidation.valid) {
                const err = new Error(locValidation.message);
                err.statusCode = 400;
                throw err;
            }
            req.body.location = locValidation.value;
        }

        // Validate date range if being updated
        if (dateFrom || dateTo) {
            const fromDate = dateFrom || existing.dateFrom;
            const toDate = dateTo || existing.dateTo;
            const dateValidation = validateDateRange(fromDate, toDate);
            if (!dateValidation.valid) {
                const err = new Error(dateValidation.message);
                err.statusCode = 400;
                throw err;
            }
        }

        // Validate coordinates if being updated
        if (latitude !== undefined && longitude !== undefined) {
            const coordValidation = validateCoordinates(latitude, longitude);
            if (!coordValidation.valid) {
                const err = new Error(coordValidation.message);
                err.statusCode = 400;
                throw err;
            }
        }

        const updated = await WeatherQuery.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.json({ success: true, data: updated });
    } catch (error) {
        next(error);
    }
});

// ─── CRUD: DELETE /api/weather/queries/:id ───────────────────────────────────
router.delete('/queries/:id', async (req, res, next) => {
    try {
        const query = await WeatherQuery.findById(req.params.id);
        if (!query) {
            const err = new Error('Weather query not found');
            err.statusCode = 404;
            throw err;
        }
        await WeatherQuery.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Query deleted successfully' });
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/weather/youtube ───────────────────────────────────────────────
// Returns YouTube video embed for the location using search
router.get('/youtube', async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) {
            const err = new Error('Location query is required');
            err.statusCode = 400;
            throw err;
        }
        const searchTerm = `${q} travel guide weather`;
        const searchQuery = encodeURIComponent(searchTerm);
        const searchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;

        // Try to find a real video ID via YouTube page scraping
        try {
            const ytRes = await fetch(`https://www.youtube.com/results?search_query=${searchQuery}`, {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
            });
            const html = await ytRes.text();
            // Extract first video ID from the search results page
            const videoIdMatch = html.match(/"videoId":"([a-zA-Z0-9_-]{11})"/);
            if (videoIdMatch && videoIdMatch[1]) {
                const videoId = videoIdMatch[1];
                const embedUrl = `https://www.youtube.com/embed/${videoId}`;
                return res.json({ success: true, embedUrl, searchUrl, location: q, videoId });
            }
        } catch (e) {
            // Fallback if scraping fails
        }

        // Fallback: just provide the search URL (no embed)
        res.json({
            success: true,
            embedUrl: null,
            searchUrl,
            location: q,
            videoId: null
        });
    } catch (error) {
        next(error);
    }
});

// ─── GET /api/weather/wiki ──────────────────────────────────────────────────
// Returns Wikipedia summary for the location
router.get('/wiki', async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) {
            const err = new Error('Location query is required');
            err.statusCode = 400;
            throw err;
        }
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`;
        const wikiRes = await fetch(url);
        if (!wikiRes.ok) {
            // Gracefully handle: location may not have a Wikipedia page
            return res.json({
                success: true,
                found: false,
                title: q,
                extract: `No Wikipedia article found for "${q}".`,
                thumbnail: null,
            });
        }
        const data = await wikiRes.json();
        res.json({
            success: true,
            found: true,
            title: data.title || q,
            extract: data.extract || '',
            thumbnail: data.thumbnail ? data.thumbnail.source : null,
            pageUrl: data.content_urls?.desktop?.page || null,
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
