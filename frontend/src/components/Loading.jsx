import './Loading.css';

export default function Loading() {
    return (
        <div className="loading-container">
            <div className="loading-spinner">
                <div className="spinner-ring"></div>
                <span className="spinner-icon">🌤️</span>
            </div>
            <p className="loading-text">Fetching weather data...</p>
        </div>
    );
}
