import './PMAccelerator.css';

export default function PMAccelerator() {
    return (
        <div className="pm-accelerator glass-card animate-fade-in">
            <div className="pma-header">
                <img className="pma-logo" src="/pm-accelerator-logo.png" alt="PM Accelerator" />
                <h3 className="pma-title">PM Accelerator</h3>
            </div>

            <p className="pma-description">
                From entry-level to VP of Product, we support PM professionals through every stage of their careers.
            </p>

            <div className="pma-links">
                <a
                    className="pma-link"
                    href="https://www.linkedin.com/school/pmaccelerator/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    🔗 LinkedIn — Product Manager Accelerator
                </a>
            </div>

            <div className="pma-credit">
                <p>Built by <strong>Chandan K T</strong></p>
                <p className="pma-tech">React • Express • MongoDB • OpenWeatherMap</p>
            </div>
        </div>
    );
}
