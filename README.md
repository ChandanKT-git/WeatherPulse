# 🌤️ WeatherPulse — Full-Stack Weather Application

A comprehensive weather app built for the **PM Accelerator** program, featuring real-time weather data, 5-day forecasts, CRUD persistence with MongoDB, multiple API integrations, and multi-format data export.

**Built by Chandan K T**

---

## ✨ Features

### Frontend
- 🔍 **Smart Search** — Search by city, zip code, GPS coordinates, or landmarks
- 📍 **Geolocation** — Get weather for your current location
- 🌡️ **Current Weather** — Temperature, feels-like, humidity, wind, pressure, clouds, visibility, sunrise/sunset
- 📅 **5-Day Forecast** — Horizontal scrollable cards with daily high/low
- 🗺️ **Interactive Map** — Leaflet + OpenStreetMap showing searched location
- 🎬 **YouTube Videos** — Embedded videos about the searched location
- 📖 **Wikipedia Info** — Location summary from Wikipedia
- ⚠️ **Error Handling** — Graceful error messages for invalid cities and API failures
- 🎨 **Premium UI** — Dark glassmorphism theme with animations

### Backend
- 📝 **CRUD Operations** — Create, Read, Update, Delete weather queries in MongoDB
- ✅ **Validation** — Date range, location, and coordinate validation
- 📤 **Data Export** — Export in JSON, CSV, XML, PDF, and Markdown formats
- 🔗 **API Integration** — OpenWeatherMap, YouTube, Wikipedia, OpenStreetMap

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (dark glassmorphism) |
| Backend | Node.js + Express |
| Database | MongoDB (Mongoose) |
| Weather API | OpenWeatherMap |
| Maps | Leaflet + OpenStreetMap |
| Videos | YouTube Embed |
| Info | Wikipedia REST API |
| Export | json2csv, PDFKit, xmlbuilder2 |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas) free tier)
- **OpenWeatherMap API Key** (free at [openweathermap.org](https://openweathermap.org/api))

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd WeatherApp
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
OPENWEATHER_API_KEY=your_openweathermap_api_key
MONGO_URI=mongodb://localhost:27017/weatherapp
PORT=5000
```

> For MongoDB Atlas, use: `MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/weatherapp`

Start the backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd frontend
npm install
npm run dev
```

The app will be available at **http://localhost:3000**

---

## 📁 Project Structure

```
WeatherApp/
├── package.json               # Root monorepo scripts
├── render.yaml                # Render deployment blueprint
├── .gitignore
├── backend/
│   ├── server.js              # Express entry (serves frontend in prod)
│   ├── db/database.js         # MongoDB connection
│   ├── models/WeatherQuery.js # Mongoose schema
│   ├── routes/weather.js      # Weather API + CRUD routes
│   ├── routes/export.js       # Data export endpoints
│   ├── middleware/errorHandler.js
│   └── utils/validators.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main application
│   │   ├── api/weatherApi.js  # API client
│   │   └── components/        # 11 React components
│   ├── index.html
│   └── vite.config.js
└── README.md
```

---

## 🔌 API Endpoints

### Weather
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather/current?q=London` | Current weather |
| GET | `/api/weather/forecast?q=London` | 5-day forecast |
| GET | `/api/weather/current?lat=51&lon=0` | Weather by coordinates |

### CRUD
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/weather/queries` | Save a weather query |
| GET | `/api/weather/queries` | List all saved queries |
| PUT | `/api/weather/queries/:id` | Update a query |
| DELETE | `/api/weather/queries/:id` | Delete a query |

### Integrations & Export
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather/youtube?q=London` | YouTube videos |
| GET | `/api/weather/wiki?q=London` | Wikipedia summary |
| GET | `/api/export/json` | Export as JSON |
| GET | `/api/export/csv` | Export as CSV |
| GET | `/api/export/xml` | Export as XML |
| GET | `/api/export/pdf` | Export as PDF |
| GET | `/api/export/markdown` | Export as Markdown |

---

## 🌐 Deploy to Render

This project is configured for **one-click deployment** on [Render](https://render.com) as a single monorepo Web Service.

### Quick Deploy

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint**
3. Connect your GitHub repo — Render will auto-detect `render.yaml`
4. Set the required environment variables when prompted:
   - `OPENWEATHER_API_KEY` — your OpenWeatherMap key
   - `MONGO_URI` — your MongoDB Atlas connection string
5. Click **Apply** — Render will build and deploy automatically

### Manual Deploy

1. Go to **Render Dashboard** → **New** → **Web Service**
2. Connect your GitHub repo
3. Configure:
   - **Root Directory:** *(leave empty)*
   - **Build Command:** `npm run render:build`
   - **Start Command:** `npm start`
4. Add environment variables:
   - `NODE_ENV` = `production`
   - `OPENWEATHER_API_KEY` = your key
   - `MONGO_URI` = your MongoDB Atlas URI
5. Deploy

> **Note:** The backend serves the React build in production, so only one service is needed.

---

## ℹ️ About PM Accelerator

From entry-level to VP of Product, we support PM professionals through every stage of their careers.

🔗 [LinkedIn — Product Manager Accelerator](https://www.linkedin.com/school/pmaccelerator/)

---

## 📄 License

This project is built for the PM Accelerator program submission.
