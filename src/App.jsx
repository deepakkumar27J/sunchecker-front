import { useState, useEffect } from "react";
import DayCard from "./components/DayCard";
import LocationBar from "./components/LocationBar";
import "./App.css";

const DEFAULT_LOCATION = {
  label: "Belfast",
  lat: 54.5973,
  lon: -5.9301,
};

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [days, setDays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    fetchSunshine(location.lat, location.lon);
  }, [location]);

  async function fetchSunshine(lat, lon) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${API_URL}/api/sunshine?lat=${lat}&lon=${lon}`
      );
      if (!res.ok) throw new Error("API request failed");
      const data = await res.json();
      setDays(data);
      setLastUpdated(new Date());
    } catch (err) {
      setError("Couldn't load sunshine data. Is the API running?");
    } finally {
      setLoading(false);
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setLocation({
        label: "My location",
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
      });
    });
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">SunChecker</h1>
        <p className="app-subtitle">Any sun today?</p>
      </header>

      <LocationBar
        location={location}
        onUseMyLocation={useMyLocation}
        onRefresh={() => fetchSunshine(location.lat, location.lon)}
      />

      <main className="app-main">
        {loading && <p className="status-text">Checking the skies…</p>}
        {error && <p className="status-text error">{error}</p>}

        {!loading && !error && (
          <div className="day-grid">
            {days.map((day) => (
              <DayCard key={day.date} day={day} />
            ))}
          </div>
        )}
      </main>

      {lastUpdated && (
        <footer className="app-footer">
          Updated{" "}
          {lastUpdated.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </footer>
      )}
    </div>
  );
}
