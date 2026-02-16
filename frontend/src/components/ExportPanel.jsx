import { downloadExport } from '../api/weatherApi';
import './ExportPanel.css';

const FORMATS = [
    { key: 'json', label: 'JSON', icon: '📄', color: '#f59e0b' },
    { key: 'csv', label: 'CSV', icon: '📊', color: '#10b981' },
    { key: 'xml', label: 'XML', icon: '📋', color: '#8b5cf6' },
    { key: 'pdf', label: 'PDF', icon: '📕', color: '#ef4444' },
    { key: 'markdown', label: 'Markdown', icon: '📝', color: '#3b82f6' },
];

export default function ExportPanel() {
    return (
        <div className="export-panel glass-card animate-fade-in-up">
            <h2 className="section-title">📤 Export Data</h2>
            <p className="export-desc">Download all saved weather queries in your preferred format:</p>
            <div className="export-buttons">
                {FORMATS.map((f) => (
                    <button
                        key={f.key}
                        className="export-btn"
                        style={{ '--export-color': f.color }}
                        onClick={() => downloadExport(f.key)}
                    >
                        <span className="export-icon">{f.icon}</span>
                        <span className="export-label">{f.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
