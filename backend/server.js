require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./db/database');
const weatherRoutes = require('./routes/weather');
const exportRoutes = require('./routes/export');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/weather', weatherRoutes);
app.use('/api/export', exportRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Production: serve React frontend ────────────────────────────────────────
if (process.env.NODE_ENV === 'production') {
    // Serve static files from frontend build
    app.use(express.static(path.join(__dirname, '../frontend/dist')));

    // SPA fallback: any non-API route serves index.html
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
    });
}

// Error handler (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🌤️  Weather App Server running on http://localhost:${PORT}`);
});
