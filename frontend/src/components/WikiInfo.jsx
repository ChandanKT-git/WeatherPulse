import './WikiInfo.css';

export default function WikiInfo({ data }) {
    if (!data || !data.found) return null;

    return (
        <div className="wiki-info glass-card animate-fade-in">
            <h3 className="section-title">📖 About {data.title}</h3>
            <div className="wiki-content">
                {data.thumbnail && (
                    <img className="wiki-thumb" src={data.thumbnail} alt={data.title} />
                )}
                <p className="wiki-extract">{data.extract}</p>
            </div>
            {data.pageUrl && (
                <a
                    className="wiki-link"
                    href={data.pageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Read more on Wikipedia →
                </a>
            )}
        </div>
    );
}
