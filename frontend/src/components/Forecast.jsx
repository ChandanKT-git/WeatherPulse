import './Forecast.css';

const ICON_URL = 'https://openweathermap.org/img/wn';
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Forecast({ data }) {
    if (!data || !data.list) return null;

    // Group by day and pick one entry per day (noon or the closest)
    const dailyMap = {};
    data.list.forEach((item) => {
        const date = item.dt_txt.split(' ')[0];
        if (!dailyMap[date]) {
            dailyMap[date] = { items: [], temps: [] };
        }
        dailyMap[date].items.push(item);
        dailyMap[date].temps.push(item.main.temp);
    });

    const days = Object.entries(dailyMap).slice(0, 5).map(([date, info]) => {
        // Pick the noon reading or the middle item
        const noonItem = info.items.find((i) => i.dt_txt.includes('12:00:00')) || info.items[Math.floor(info.items.length / 2)];
        const d = new Date(date);
        return {
            date,
            dayName: DAY_NAMES[d.getDay()],
            dayNum: d.getDate(),
            month: d.toLocaleString('default', { month: 'short' }),
            icon: noonItem.weather[0]?.icon,
            description: noonItem.weather[0]?.description,
            tempHigh: Math.round(Math.max(...info.temps)),
            tempLow: Math.round(Math.min(...info.temps)),
            humidity: noonItem.main.humidity,
            wind: noonItem.wind?.speed,
        };
    });

    return (
        <div className="forecast">
            <h2 className="section-title">📅 5-Day Forecast</h2>
            <div className="forecast-cards">
                {days.map((day, i) => (
                    <div
                        className="forecast-card glass-card"
                        key={day.date}
                        style={{ animationDelay: `${i * 80}ms` }}
                    >
                        <p className="fc-day">{day.dayName}</p>
                        <p className="fc-date">{day.month} {day.dayNum}</p>
                        {day.icon && (
                            <img
                                className="fc-icon"
                                src={`${ICON_URL}/${day.icon}@2x.png`}
                                alt={day.description}
                            />
                        )}
                        <p className="fc-desc">{day.description}</p>
                        <div className="fc-temps">
                            <span className="fc-high">{day.tempHigh}°</span>
                            <span className="fc-low">{day.tempLow}°</span>
                        </div>
                        <div className="fc-meta">
                            <span>💧 {day.humidity}%</span>
                            <span>💨 {day.wind} m/s</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
