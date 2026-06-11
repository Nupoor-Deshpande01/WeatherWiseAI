import { useState, useEffect } from 'react';
import { fetchWeather, fetchAirQuality, formatLocationName } from '../api/weatherApi';

export function useWeather(location) {
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!location?.latitude || !location?.longitude) return undefined;

    const controller = new AbortController();
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const [weatherData, aqiData] = await Promise.all([
          fetchWeather(location.latitude, location.longitude, controller.signal),
          fetchAirQuality(location.latitude, location.longitude, controller.signal),
        ]);

        if (!cancelled) {
          setWeather(weatherData);
          setAirQuality(aqiData);
        }
      } catch (err) {
        if (!cancelled && err.name !== 'AbortError') {
          setError(err.message ?? 'Failed to load weather data.');
          setWeather(null);
          setAirQuality(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [location, retryKey]);

  const locationLabel = location ? formatLocationName(location) : '';

  return {
    weather,
    airQuality,
    loading,
    error,
    locationLabel,
    retry: () => setRetryKey((key) => key + 1),
  };
}
