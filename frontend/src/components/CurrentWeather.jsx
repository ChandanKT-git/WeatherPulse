import './CurrentWeather.css';

const ICON_URL = 'https://openweathermap.org/img/wn';

export default function CurrentWeather({ data }) {
    if (!data || !data.main) return null;

    const { main, weather, wind, sys, name, clouds, visibility } = data;
    const w = weather?.[0] || {};
    const iconUrl = w.icon ? `${ICON_URL}/${w.icon}@4x.png` : null;

    // Determine time of day for background accent
    const sunrise = sys?.sunrise ? new Date(sys.sunrise * 1000) : null;
    const sunset = sys?.sunset ? new Date(sys.sunset * 1000) : null;

    return (
        <div className="current-weather glass-card">
            <div className="cw-main">
                <div className="cw-left">
                    <p className="cw-location">
                        {name}{sys?.country ? `, ${sys.country}` : ''}
                    </p>
                    <div className="cw-temp-row">
                        <span className="cw-temp">{Math.round(main.temp)}°</span>
                        <span className="cw-unit">C</span>
                    </div>
                    <p className="cw-description">{w.description}</p>
                    <p className="cw-feels">Feels like {Math.round(main.feels_like)}°C</p>
                </div>
                <div className="cw-right">
                    {iconUrl && (
                        <img className="cw-icon" src={iconUrl} alt={w.description} />
                    )}
                    <div className="cw-hi-lo">
                        <span className="cw-hi">↑ {Math.round(main.temp_max)}°</span>
                        <span className="cw-lo">↓ {Math.round(main.temp_min)}°</span>
                    </div>
                </div>
            </div>

            <div className="cw-details">
                <div className="cw-detail-item">
                    <span className="cw-detail-icon">💧</span>
                    <span className="cw-detail-label">Humidity</span>
                    <span className="cw-detail-value">{main.humidity}%</span>
                </div>
                <div className="cw-detail-item">
                    <span className="cw-detail-icon">💨</span>
                    <span className="cw-detail-label">Wind</span>
                    <span className="cw-detail-value">{wind?.speed} m/s</span>
                </div>
                <div className="cw-detail-item">
                    <span className="cw-detail-icon">🌡️</span>
                    <span className="cw-detail-label">Pressure</span>
                    <span className="cw-detail-value">{main.pressure} hPa</span>
                </div>
                <div className="cw-detail-item">
                    <span className="cw-detail-icon">☁️</span>
                    <span className="cw-detail-label">Clouds</span>
                    <span className="cw-detail-value">{clouds?.all ?? 0}%</span>
                </div>
                <div className="cw-detail-item">
                    <span className="cw-detail-icon">👁️</span>
                    <span className="cw-detail-label">Visibility</span>
                    <span className="cw-detail-value">{visibility ? `${(visibility / 1000).toFixed(1)} km` : 'N/A'}</span>
                </div>
                {sunrise && (
                    <div className="cw-detail-item">
                        <span className="cw-detail-icon">🌅</span>
                        <span className="cw-detail-label">Sunrise</span>
                        <span className="cw-detail-value">{sunrise.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                )}
                {sunset && (
                    <div className="cw-detail-item">
                        <span className="cw-detail-icon">🌇</span>
                        <span className="cw-detail-label">Sunset</span>
                        <span className="cw-detail-value">{sunset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
