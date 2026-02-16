import './YouTubeSection.css';

export default function YouTubeSection({ data }) {
    if (!data || !data.success) return null;

    return (
        <div className="youtube-section glass-card">
            <h3 className="section-title">🎬 Videos about {data.location}</h3>
            {data.embedUrl ? (
                <div className="yt-embed-wrapper">
                    <iframe
                        className="yt-iframe"
                        src={data.embedUrl}
                        title={`YouTube videos about ${data.location}`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            ) : (
                <div className="yt-fallback">
                    <span className="yt-fallback-icon">▶️</span>
                    <p>Search YouTube for videos about {data.location}</p>
                </div>
            )}
            <a
                className="yt-link"
                href={data.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                🔗 View more on YouTube →
            </a>
        </div>
    );
}
