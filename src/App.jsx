import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { CloudSun } from 'lucide-react';
import { DynamicBackground } from './components/background/DynamicBackground';
import { SearchBar } from './components/layout/SearchBar';
import { CurrentWeather } from './components/weather/CurrentWeather';
import { HourlyForecast } from './components/weather/HourlyForecast';
import { DailyForecast } from './components/weather/DailyForecast';
import { WeatherStats } from './components/weather/WeatherStats';
import { ClothesDryingAssistant } from './components/assistants/ClothesDryingAssistant';
import { SelfCareAssistant } from './components/assistants/SelfCareAssistant';
import { OutfitRecommendation } from './components/assistants/OutfitRecommendation';
import { AQIDashboard } from './components/dashboard/AQIDashboard';
import { LoadingSkeleton } from './components/ui/LoadingSkeleton';
import { ErrorState } from './components/ui/ErrorState';
import { useGeolocation } from './hooks/useGeolocation';
import { useWeather } from './hooks/useWeather';
import { getBackgroundTheme } from './utils/weatherHelpers';

export default function App() {
  const { position, error: geoError, loading: geoLoading, requestLocation } = useGeolocation();
  const [selectedLocation, setSelectedLocation] = useState(null);

  const activeLocation = selectedLocation ?? (position
    ? {
        latitude: position.latitude,
        longitude: position.longitude,
        name: 'Current Location',
        country: '',
      }
    : null);

  const { weather, airQuality, loading, error, locationLabel, retry } = useWeather(activeLocation);

  const handleUseLocation = useCallback(() => {
    setSelectedLocation(null);
    requestLocation();
  }, [requestLocation]);

  const backgroundTheme = weather
    ? getBackgroundTheme(weather.current.weather_code, weather.current.is_day)
    : 'cloudy';

  const displayLabel = selectedLocation?.name === 'Current Location' && locationLabel
    ? locationLabel
    : locationLabel || 'WeatherWise AI';

  const showInitialLoading = geoLoading && !selectedLocation && !weather;
  const showWeatherLoading = loading && !weather;

  return (
    <>
      <DynamicBackground theme={backgroundTheme} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2"
      >
        Skip to main content
      </a>

      <div className="relative min-h-screen">
        <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/60 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6 md:py-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/20">
                <CloudSun className="h-5 w-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold tracking-tight">
                  Weather<span className="text-gradient">Wise</span> AI
                </h1>
                <p className="text-[11px] text-white/40">Smart weather insights</p>
              </div>
            </motion.div>

            <SearchBar
              onSelect={setSelectedLocation}
              onUseLocation={handleUseLocation}
              locationLoading={geoLoading}
            />
          </div>
        </header>

        <main id="main-content" className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
          {showInitialLoading || showWeatherLoading ? (
            <LoadingSkeleton />
          ) : error ? (
            <ErrorState
              title="Unable to Load Weather"
              message={error}
              onRetry={retry}
              showLocationHint={!!geoError}
            />
          ) : !activeLocation && geoError ? (
            <ErrorState
              title="Location Required"
              message={geoError}
              onRetry={requestLocation}
              showLocationHint
            />
          ) : !activeLocation ? (
            <ErrorState
              title="Welcome to WeatherWise AI"
              message="Search for a city or enable location access to get started."
              showLocationHint
            />
          ) : weather ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <CurrentWeather weather={weather} locationLabel={displayLabel} />
              <WeatherStats weather={weather} />
              <HourlyForecast weather={weather} />

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                  <DailyForecast weather={weather} />
                  <div className="grid gap-6 md:grid-cols-2">
                    <ClothesDryingAssistant weather={weather} />
                    <SelfCareAssistant weather={weather} />
                  </div>
                </div>

                <div className="space-y-6">
                  <OutfitRecommendation weather={weather} />
                  {airQuality && <AQIDashboard airQuality={airQuality} />}
                </div>
              </div>
            </motion.div>
          ) : null}
        </main>

        <footer className="border-t border-white/5 py-6 text-center">
          <p className="text-xs text-white/30">
            Powered by{' '}
            <a
              href="https://open-meteo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-400/60 underline-offset-2 hover:text-sky-400 hover:underline"
            >
              Open-Meteo
            </a>
            {' '}· Built with React, Tailwind &amp; Framer Motion
          </p>
        </footer>
      </div>
    </>
  );
}
