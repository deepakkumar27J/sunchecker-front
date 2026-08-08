export default function LocationBar({ location, onUseMyLocation, onRefresh }) {
  return (
    <div className="location-bar">
      <div className="location-info">
        <span className="location-pin">📍</span>
        <span className="location-label">{location.label}</span>
      </div>
      <div className="location-actions">
        <button className="btn-icon" onClick={onUseMyLocation} title="Use my location">
          ◎
        </button>
        <button className="btn-icon" onClick={onRefresh} title="Refresh">
          ↻
        </button>
      </div>
    </div>
  );
}
