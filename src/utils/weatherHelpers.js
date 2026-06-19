export const WMO_CODES = {
  0: { label: 'Clear sky', icon: 'sun', category: 'clear' },
  1: { label: 'Mainly clear', icon: 'sun', category: 'clear' },
  2: { label: 'Partly cloudy', icon: 'cloud-sun', category: 'cloudy' },
  3: { label: 'Overcast', icon: 'cloud', category: 'cloudy' },
  45: { label: 'Fog', icon: 'cloud-fog', category: 'cloudy' },
  48: { label: 'Depositing rime fog', icon: 'cloud-fog', category: 'cloudy' },
  51: { label: 'Light drizzle', icon: 'cloud-drizzle', category: 'rainy' },
  53: { label: 'Moderate drizzle', icon: 'cloud-drizzle', category: 'rainy' },
  55: { label: 'Dense drizzle', icon: 'cloud-drizzle', category: 'rainy' },
  56: { label: 'Freezing drizzle', icon: 'cloud-drizzle', category: 'rainy' },
  57: { label: 'Dense freezing drizzle', icon: 'cloud-drizzle', category: 'rainy' },
  61: { label: 'Slight rain', icon: 'cloud-rain', category: 'rainy' },
  63: { label: 'Moderate rain', icon: 'cloud-rain', category: 'rainy' },
  65: { label: 'Heavy rain', icon: 'cloud-rain', category: 'rainy' },
  66: { label: 'Freezing rain', icon: 'cloud-rain', category: 'rainy' },
  67: { label: 'Heavy freezing rain', icon: 'cloud-rain', category: 'rainy' },
  71: { label: 'Slight snow', icon: 'cloud-snow', category: 'snowy' },
  73: { label: 'Moderate snow', icon: 'cloud-snow', category: 'snowy' },
  75: { label: 'Heavy snow', icon: 'cloud-snow', category: 'snowy' },
  77: { label: 'Snow grains', icon: 'cloud-snow', category: 'snowy' },
  80: { label: 'Rain showers', icon: 'cloud-rain', category: 'rainy' },
  81: { label: 'Moderate rain showers', icon: 'cloud-rain', category: 'rainy' },
  82: { label: 'Violent rain showers', icon: 'cloud-rain', category: 'rainy' },
  85: { label: 'Snow showers', icon: 'cloud-snow', category: 'snowy' },
  86: { label: 'Heavy snow showers', icon: 'cloud-snow', category: 'snowy' },
  95: { label: 'Thunderstorm', icon: 'cloud-lightning', category: 'storm' },
  96: { label: 'Thunderstorm with hail', icon: 'cloud-lightning', category: 'storm' },
  99: { label: 'Heavy thunderstorm with hail', icon: 'cloud-lightning', category: 'storm' },
};

export function getWeatherInfo(code) {
  return WMO_CODES[code] ?? { label: 'Unknown', icon: 'cloud', category: 'cloudy' };
}

export function getMascotType(weatherCode, isDay) {
  const info = getWeatherInfo(weatherCode);
  if (!isDay && info.category !== 'storm') return 'night';
  if (info.category === 'storm') return 'storm';
  if (info.category === 'rainy') return 'rainy';
  if (info.category === 'snowy') return 'snowy';
  if (info.category === 'clear') return 'sunny';
  return 'cloudy';
}

export function getBackgroundTheme(weatherCode, isDay) {
  const info = getWeatherInfo(weatherCode);
  if (!isDay) return 'night';
  if (info.category === 'storm') return 'storm';
  if (info.category === 'rainy') return 'rain';
  if (info.category === 'clear') return 'sunny';
  if (info.category === 'snowy') return 'cloudy';
  return 'cloudy';
}

export function getWindDirection(degrees) {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

export function getUvLevel(uv) {
  if (uv <= 2) return { label: 'Low', color: 'text-emerald-400', bg: 'bg-emerald-500' };
  if (uv <= 5) return { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500' };
  if (uv <= 7) return { label: 'High', color: 'text-orange-400', bg: 'bg-orange-500' };
  if (uv <= 10) return { label: 'Very High', color: 'text-red-400', bg: 'bg-red-500' };
  return { label: 'Extreme', color: 'text-purple-400', bg: 'bg-purple-500' };
}

export function getAqiInfo(aqi) {
  if (aqi == null) return { label: 'Unavailable', color: 'text-slate-400', bg: 'bg-slate-500', description: 'Air quality data not available' };
  if (aqi <= 50) return { label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500', description: 'Air quality is satisfactory' };
  if (aqi <= 100) return { label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500', description: 'Acceptable for most people' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive', color: 'text-orange-400', bg: 'bg-orange-500', description: 'Sensitive groups may experience effects' };
  if (aqi <= 200) return { label: 'Unhealthy', color: 'text-red-400', bg: 'bg-red-500', description: 'Everyone may begin to experience effects' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: 'text-purple-400', bg: 'bg-purple-500', description: 'Health alert — everyone may experience serious effects' };
  return { label: 'Hazardous', color: 'text-rose-500', bg: 'bg-rose-600', description: 'Emergency conditions — avoid outdoor activity' };
}

export function formatTime(isoString, timezone) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: timezone,
  }).format(new Date(isoString));
}

export function formatDay(isoString, timezone) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: timezone,
  }).format(new Date(isoString));
}

export function formatDayName(isoString, timezone) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: timezone,
  }).format(new Date(isoString));
}

export function isToday(isoString, timezone) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(new Date());
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: timezone }).format(new Date(isoString));
  return today === date;
}
