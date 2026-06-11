export function analyzeDryingConditions(hourly, timezone) {
  if (!hourly?.time?.length) {
    return { slots: [], estimate: null, summary: 'Insufficient data for drying analysis.' };
  }

  const slots = [];
  const now = Date.now();

  for (let i = 0; i < hourly.time.length; i++) {
    const time = new Date(hourly.time[i]).getTime();
    if (time < now - 3600000) continue;

    const humidity = hourly.relative_humidity_2m[i];
    const rainProb = hourly.precipitation_probability[i] ?? 0;
    const cloudCover = hourly.cloud_cover[i] ?? 50;
    const uv = hourly.uv_index[i] ?? 0;
    const isDay = hourly.is_day[i];
    const temp = hourly.temperature_2m[i];

    const sunlightScore = isDay ? Math.max(0, (100 - cloudCover) / 100) * (uv / 11) : 0;
    const humidityScore = Math.max(0, (100 - humidity) / 100);
    const rainScore = Math.max(0, (100 - rainProb) / 100);
    const tempBonus = temp >= 20 ? 1.1 : temp >= 15 ? 1 : temp >= 10 ? 0.85 : 0.6;

    const score = (sunlightScore * 0.4 + humidityScore * 0.35 + rainScore * 0.25) * tempBonus;

    let rating;
    if (score >= 0.75) rating = 'excellent';
    else if (score >= 0.55) rating = 'good';
    else if (score >= 0.35) rating = 'fair';
    else rating = 'poor';

    slots.push({
      time: hourly.time[i],
      humidity,
      rainProb,
      cloudCover,
      uv,
      isDay,
      temp,
      score,
      rating,
      label: new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        timeZone: timezone,
      }).format(new Date(hourly.time[i])),
    });
  }

  const bestSlots = [...slots]
    .filter((s) => s.rating === 'excellent' || s.rating === 'good')
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const currentHumidity = hourly.relative_humidity_2m[0];
  const avgRainProb = slots.slice(0, 6).reduce((sum, s) => sum + s.rainProb, 0) / Math.min(6, slots.length);
  const avgCloud = slots.slice(0, 6).reduce((sum, s) => sum + s.cloudCover, 0) / Math.min(6, slots.length);

  let baseHours = 4;
  if (currentHumidity > 80) baseHours += 3;
  else if (currentHumidity > 65) baseHours += 1.5;
  else if (currentHumidity < 45) baseHours -= 1;

  if (avgRainProb > 60) baseHours += 4;
  else if (avgRainProb > 30) baseHours += 2;

  if (avgCloud > 70) baseHours += 2;
  else if (avgCloud < 30) baseHours -= 0.5;

  baseHours = Math.max(1.5, Math.min(12, baseHours));

  let summary;
  if (bestSlots.length === 0) {
    summary = 'Conditions are not ideal for outdoor drying today. Consider indoor drying or wait for clearer windows.';
  } else if (avgRainProb > 50) {
    summary = 'High rain probability detected. Use covered outdoor areas or short drying windows between showers.';
  } else if (currentHumidity > 75) {
    summary = 'Humidity is high — drying will take longer. Best results during midday when UV and airflow peak.';
  } else {
    summary = 'Good drying conditions available. Hang clothes during peak sunlight slots for fastest results.';
  }

  return {
    slots: bestSlots,
    allSlots: slots.slice(0, 12),
    estimate: {
      hours: Math.round(baseHours * 10) / 10,
      label: baseHours <= 3 ? 'Fast' : baseHours <= 6 ? 'Moderate' : 'Slow',
    },
    summary,
  };
}
