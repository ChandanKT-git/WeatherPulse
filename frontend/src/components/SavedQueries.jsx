import { useState, useEffect, useCallback } from 'react';
import { getQueries, updateQuery, deleteQuery } from '../api/weatherApi';
import './SavedQueries.css';

export default function SavedQueries() {
    const [queries, setQueries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const loadQueries = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await getQueries();
            setQueries(res.data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadQueries();
    }, [loadQueries]);

    const handleEdit = (query) => {
        setEditingId(query._id);
        setEditForm({
            location: query.location,
            dateFrom: query.dateFrom ? new Date(query.dateFrom).toISOString().split('T')[0] : '',
            dateTo: query.dateTo ? new Date(query.dateTo).toISOString().split('T')[0] : '',
            temperature: query.temperature ?? '',
            humidity: query.humidity ?? '',
            description: query.description ?? '',
        });
    };

    const handleUpdate = async () => {
        try {
            await updateQuery(editingId, editForm);
            setEditingId(null);
            loadQueries();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this record?')) return;
        try {
            await deleteQuery(id);
            loadQueries();
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <div className="saved-queries glass-card">
                <h2 className="section-title">📋 Saved Weather Queries</h2>
                <p className="sq-loading">Loading saved queries...</p>
            </div>
        );
    }

    return (
        <div className="saved-queries glass-card animate-fade-in-up">
            <div className="sq-header">
                <h2 className="section-title">📋 Saved Weather Queries</h2>
                <button className="btn btn-secondary btn-sm" onClick={loadQueries}>
                    🔄 Refresh
                </button>
            </div>

            {error && <p className="sq-error">❌ {error}</p>}

            {queries.length === 0 ? (
                <div className="sq-empty">
                    <span className="sq-empty-icon">📭</span>
                    <p>No saved queries yet.</p>
                    <p className="sq-empty-hint">Search for weather and save it to see records here.</p>
                </div>
            ) : (
                <div className="sq-table-wrapper">
                    <table className="sq-table">
                        <thead>
                            <tr>
                                <th>Location</th>
                                <th>Temp (°C)</th>
                                <th>Description</th>
                                <th>Humidity</th>
                                <th>Date Range</th>
                                <th>Saved At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {queries.map((q) => (
                                <tr key={q._id}>
                                    {editingId === q._id ? (
                                        <>
                                            <td>
                                                <input
                                                    className="input sq-edit-input"
                                                    value={editForm.location}
                                                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className="input sq-edit-input"
                                                    type="number"
                                                    value={editForm.temperature}
                                                    onChange={(e) => setEditForm({ ...editForm, temperature: e.target.value })}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className="input sq-edit-input"
                                                    value={editForm.description}
                                                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                                />
                                            </td>
                                            <td>
                                                <input
                                                    className="input sq-edit-input"
                                                    type="number"
                                                    value={editForm.humidity}
                                                    onChange={(e) => setEditForm({ ...editForm, humidity: e.target.value })}
                                                />
                                            </td>
                                            <td>
                                                <div className="sq-edit-dates">
                                                    <input
                                                        className="input sq-edit-input"
                                                        type="date"
                                                        value={editForm.dateFrom}
                                                        onChange={(e) => setEditForm({ ...editForm, dateFrom: e.target.value })}
                                                    />
                                                    <input
                                                        className="input sq-edit-input"
                                                        type="date"
                                                        value={editForm.dateTo}
                                                        onChange={(e) => setEditForm({ ...editForm, dateTo: e.target.value })}
                                                    />
                                                </div>
                                            </td>
                                            <td>{new Date(q.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <div className="sq-actions">
                                                    <button className="btn btn-primary btn-sm" onClick={handleUpdate}>✅</button>
                                                    <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>❌</button>
                                                </div>
                                            </td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="sq-location">{q.location}</td>
                                            <td>{q.temperature != null ? `${Math.round(q.temperature)}°` : 'N/A'}</td>
                                            <td className="sq-desc">{q.description || 'N/A'}</td>
                                            <td>{q.humidity != null ? `${q.humidity}%` : 'N/A'}</td>
                                            <td>
                                                {q.dateFrom ? new Date(q.dateFrom).toLocaleDateString() : 'N/A'}
                                                {' → '}
                                                {q.dateTo ? new Date(q.dateTo).toLocaleDateString() : 'N/A'}
                                            </td>
                                            <td>{new Date(q.createdAt).toLocaleDateString()}</td>
                                            <td>
                                                <div className="sq-actions">
                                                    <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(q)}>✏️</button>
                                                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(q._id)}>🗑️</button>
                                                </div>
                                            </td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
