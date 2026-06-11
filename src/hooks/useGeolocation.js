import { useState, useEffect, useCallback } from 'react';

const geoSupported = typeof navigator !== 'undefined' && !!navigator.geolocation;

export function useGeolocation() {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(
    geoSupported ? null : 'Geolocation is not supported by your browser.'
  );
  const [loading, setLoading] = useState(geoSupported);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        const messages = {
          1: 'Location access denied. Search for a city instead.',
          2: 'Location unavailable. Please try again or search manually.',
          3: 'Location request timed out. Please try again.',
        };
        setError(messages[err.code] ?? 'Unable to detect location.');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 300000 }
    );
  }, []);

  useEffect(() => {
    if (!geoSupported) return undefined;

    const handleSuccess = (pos) => {
      setPosition({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });
      setLoading(false);
    };

    const handleError = (err) => {
      const messages = {
        1: 'Location access denied. Search for a city instead.',
        2: 'Location unavailable. Please try again or search manually.',
        3: 'Location request timed out. Please try again.',
      };
      setError(messages[err.code] ?? 'Unable to detect location.');
      setLoading(false);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 300000,
    });

    return undefined;
  }, []);

  return { position, error, loading, requestLocation };
}
