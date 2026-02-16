import './Header.css';

export default function Header({ activeTab, onTabChange }) {
    return (
        <header className="header">
            <div className="container header-inner">
                <div className="header-brand">
                    <span className="header-logo">🌤️</span>
                    <h1 className="header-title">WeatherPulse</h1>
                </div>

                <nav className="header-nav">
                    <button
                        className={`nav-tab ${activeTab === 'weather' ? 'active' : ''}`}
                        onClick={() => onTabChange('weather')}
                    >
                        <span className="nav-icon">🌍</span>
                        Weather
                    </button>
                    <button
                        className={`nav-tab ${activeTab === 'saved' ? 'active' : ''}`}
                        onClick={() => onTabChange('saved')}
                    >
                        <span className="nav-icon">📋</span>
                        Saved Queries
                    </button>
                </nav>
            </div>
        </header>
    );
}
