import { useState, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import WeatherMap from './components/WeatherMap';
import YouTubeSection from './components/YouTubeSection';
import WikiInfo from './components/WikiInfo';
import SavedQueries from './components/SavedQueries';
import ExportPanel from './components/ExportPanel';
import ErrorMessage from './components/ErrorMessage';
import Loading from './components/Loading';
import PMAccelerator from './components/PMAccelerator';
import {
    fetchCurrentWeather, fetchCurrentWeatherByCoords,
    fetchForecast, fetchForecastByCoords,
    fetchYouTube, fetchWiki, saveQuery,
} from './api/weatherApi';
import './App.css';

export default function App() {
    const [activeTab, setActiveTab] = useState('weather');
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [youtube, setYoutube] = useState(null);
    const [wiki, setWiki] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [locationName, setLocationName] = useState('');
    const [saveStatus, setSaveStatus] = useState(null);

    const clearError = useCallback(() => setError(null), []);

    const searchWeather = useCallback(async (query) => {
        setLoading(true);
        setError(null);
        setWeather(null);
        setForecast(null);
        setYoutube(null);
        setWiki(null);
        setSaveStatus(null);
        try {
            const [weatherData, forecastData] = await Promise.all([
                fetchCurrentWeather(query),
                fetchForecast(query),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
            setLocationName(weatherData.name || query);

            // Fire-and-forget for supplementary APIs
            fetchYouTube(weatherData.name || query).then(setYoutube).catch(() => { });
            fetchWiki(weatherData.name || query).then(setWiki).catch(() => { });
        } catch (err) {
            setError(err.message || 'Failed to fetch weather. Please check your input.');
        } finally {
            setLoading(false);
        }
    }, []);

    const searchByCoords = useCallback(async (lat, lon) => {
        setLoading(true);
        setError(null);
        setWeather(null);
        setForecast(null);
        setYoutube(null);
        setWiki(null);
        setSaveStatus(null);
        try {
            const [weatherData, forecastData] = await Promise.all([
                fetchCurrentWeatherByCoords(lat, lon),
                fetchForecastByCoords(lat, lon),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
            setLocationName(weatherData.name || `${lat}, ${lon}`);

            fetchYouTube(weatherData.name || `${lat},${lon}`).then(setYoutube).catch(() => { });
            fetchWiki(weatherData.name || `${lat},${lon}`).then(setWiki).catch(() => { });
        } catch (err) {
            setError(err.message || 'Failed to fetch weather for your location.');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleSave = useCallback(async (dateFrom, dateTo) => {
        if (!weather) return;
        setSaveStatus(null);
        try {
            await saveQuery({
                location: weather.name || locationName,
                latitude: weather.coord?.lat,
                longitude: weather.coord?.lon,
                dateFrom,
                dateTo,
                temperature: weather.main?.temp,
                feelsLike: weather.main?.feels_like,
                tempMin: weather.main?.temp_min,
                tempMax: weather.main?.temp_max,
                description: weather.weather?.[0]?.description || '',
                icon: weather.weather?.[0]?.icon || '',
                humidity: weather.main?.humidity,
                windSpeed: weather.wind?.speed,
                pressure: weather.main?.pressure,
                weatherData: weather,
            });
            setSaveStatus('✅ Weather data saved successfully!');
        } catch (err) {
            setSaveStatus(`❌ ${err.message}`);
        }
    }, [weather, locationName]);

    return (
        <div className="app">
            <Header activeTab={activeTab} onTabChange={setActiveTab} />

            <main className="container main-content">
                {activeTab === 'weather' && (
                    <>
                        <SearchBar
                            onSearch={searchWeather}
                            onGeolocate={searchByCoords}
                            onSave={handleSave}
                            hasWeather={!!weather}
                            saveStatus={saveStatus}
                        />

                        {error && <ErrorMessage message={error} onDismiss={clearError} />}
                        {loading && <Loading />}

                        {weather && !loading && (
                            <div className="weather-results animate-fade-in-up">
                                <CurrentWeather data={weather} />
                                {forecast && <Forecast data={forecast} />}

                                <div className="integrations-grid">
                                    {weather.coord && (
                                        <WeatherMap lat={weather.coord.lat} lon={weather.coord.lon} name={locationName} />
                                    )}
                                    {youtube && <YouTubeSection data={youtube} />}
                                </div>

                                {wiki && wiki.found && <WikiInfo data={wiki} />}
                            </div>
                        )}

                        <PMAccelerator />
                    </>
                )}

                {activeTab === 'saved' && (
                    <>
                        <SavedQueries />
                        <ExportPanel />
                    </>
                )}
            </main>
        </div>
    );
}
