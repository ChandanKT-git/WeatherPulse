import { useEffect, useState } from 'react';
import './ErrorMessage.css';

export default function ErrorMessage({ message, onDismiss }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        setVisible(true);
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onDismiss, 300);
        }, 8000);
        return () => clearTimeout(timer);
    }, [message, onDismiss]);

    return (
        <div className={`error-message ${visible ? 'visible' : 'hidden'}`}>
            <div className="error-content">
                <span className="error-icon">⚠️</span>
                <div className="error-text">
                    <p className="error-title">Something went wrong</p>
                    <p className="error-detail">{message}</p>
                </div>
                <button className="error-close" onClick={onDismiss}>✕</button>
            </div>
        </div>
    );
}
