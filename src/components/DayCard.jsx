export default function DayCard({ day }) {
  const hasSun = day.hasSun;

  return (
    <div className={`day-card ${hasSun ? "has-sun" : "no-sun"}`}>
      <div className="day-icon">{hasSun ? "☀️" : "☁️"}</div>

      <h2 className="day-label">{day.dayLabel}</h2>
      <p className="day-date">{formatDate(day.date)}</p>

      <p className="day-verdict">
        {hasSun ? "Some sun expected" : "No sun today"}
      </p>

      {hasSun && day.sunnyHours.length > 0 && (
        <div className="sunny-hours">
          <p className="sunny-hours-label">Sunny around:</p>
          <div className="hour-chips">
            {day.sunnyHours.map((h) => (
              <span
                key={h.time}
                className="hour-chip"
                title={`${Math.round(h.sunshineSecs / 60)} mins of sun`}
              >
                {formatHour(h.time)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function formatHour(time) {
  const [h] = time.split(":");
  const hour = parseInt(h, 10);
  return hour === 0 ? "12am"
    : hour < 12 ? `${hour}am`
    : hour === 12 ? "12pm"
    : `${hour - 12}pm`;
}
