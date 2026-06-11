export function generateSelfCareTips({ current, hourly, daily }) {
  const tips = [];
  const temp = current.temperature_2m;
  const humidity = current.relative_humidity_2m;
  const uv = current.uv_index;
  const wind = current.wind_speed_10m;
  const isDay = current.is_day;
  const weatherCode = current.weather_code;

  const rainProbNext6h = hourly?.precipitation_probability?.length
    ? hourly.precipitation_probability.slice(0, 6).reduce((sum, p) => sum + p, 0) / Math.min(6, hourly.precipitation_probability.length)
    : 0;

  // Hydration
  if (temp >= 30) {
    tips.push({
      category: 'hydration',
      icon: 'droplets',
      title: 'Stay Extra Hydrated',
      text: `At ${Math.round(temp)}°C, drink water every 30–45 minutes. Aim for 3+ liters today.`,
      priority: 'high',
    });
  } else if (temp >= 25) {
    tips.push({
      category: 'hydration',
      icon: 'droplets',
      title: 'Hydration Reminder',
      text: 'Warm weather increases fluid loss. Keep a water bottle handy and sip regularly.',
      priority: 'medium',
    });
  } else if (temp <= 5) {
    tips.push({
      category: 'hydration',
      icon: 'droplets',
      title: 'Warm Fluids Help',
      text: 'Cold air is dehydrating too. Warm herbal tea or water helps maintain hydration.',
      priority: 'medium',
    });
  } else {
    tips.push({
      category: 'hydration',
      icon: 'droplets',
      title: 'Daily Hydration',
      text: 'Aim for 2 liters of water today. Adjust based on activity level.',
      priority: 'low',
    });
  }

  // Skin care
  if (uv >= 6) {
    tips.push({
      category: 'skincare',
      icon: 'sun',
      title: 'High UV — Protect Skin',
      text: `UV index is ${uv.toFixed(1)}. Apply SPF 50+, reapply every 2 hours, and wear a hat.`,
      priority: 'high',
    });
  } else if (uv >= 3 && isDay) {
    tips.push({
      category: 'skincare',
      icon: 'sun',
      title: 'Use Sunscreen',
      text: 'Moderate UV levels today. SPF 30+ recommended for outdoor activities.',
      priority: 'medium',
    });
  }

  if (humidity < 35) {
    tips.push({
      category: 'skincare',
      icon: 'sparkles',
      title: 'Dry Air Alert',
      text: 'Low humidity can dry your skin. Use moisturizer and lip balm throughout the day.',
      priority: 'medium',
    });
  } else if (humidity > 80) {
    tips.push({
      category: 'skincare',
      icon: 'sparkles',
      title: 'Humid Conditions',
      text: 'High humidity may cause oily skin. Use lightweight, non-comedogenic products.',
      priority: 'low',
    });
  }

  // Rain safety
  if (rainProbNext6h > 60 || [61, 63, 65, 80, 81, 82, 95, 96, 99].includes(weatherCode)) {
    tips.push({
      category: 'rain',
      icon: 'umbrella',
      title: 'Rain Safety',
      text: 'Carry an umbrella and wear waterproof footwear. Avoid flooded areas and stay visible in low light.',
      priority: 'high',
    });
  } else if (rainProbNext6h > 30) {
    tips.push({
      category: 'rain',
      icon: 'umbrella',
      title: 'Showers Possible',
      text: 'Keep a compact umbrella or rain jacket nearby for unexpected showers.',
      priority: 'medium',
    });
  }

  // General health
  if (temp >= 35) {
    tips.push({
      category: 'health',
      icon: 'heart-pulse',
      title: 'Heat Advisory',
      text: 'Limit strenuous outdoor activity between 11 AM–4 PM. Seek shade and cool spaces.',
      priority: 'high',
    });
  }

  if (temp <= 0) {
    tips.push({
      category: 'health',
      icon: 'heart-pulse',
      title: 'Cold Weather Care',
      text: 'Layer up and protect extremities. Watch for signs of frostbite on exposed skin.',
      priority: 'high',
    });
  }

  if (wind >= 40) {
    tips.push({
      category: 'health',
      icon: 'wind',
      title: 'Strong Winds',
      text: 'Secure loose items outdoors. Wind chill may feel colder than the thermometer reads.',
      priority: 'medium',
    });
  }

  if (humidity > 85 && temp >= 28) {
    tips.push({
      category: 'health',
      icon: 'heart-pulse',
      title: 'High Heat Index',
      text: 'Humidity makes it feel hotter. Take breaks in air-conditioned spaces.',
      priority: 'high',
    });
  }

  const maxUvWeek = Math.max(...(daily?.uv_index_max ?? [uv]));
  if (maxUvWeek >= 8) {
    tips.push({
      category: 'skincare',
      icon: 'sun',
      title: 'Weekly UV Peak',
      text: `UV peaks at ${maxUvWeek.toFixed(1)} this week. Plan outdoor activities for morning or evening.`,
      priority: 'medium',
    });
  }

  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return tips.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
