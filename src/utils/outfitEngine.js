export function recommendOutfit({ current, daily }) {
  const temp = current.temperature_2m;
  const feelsLike = current.apparent_temperature;
  const humidity = current.relative_humidity_2m;
  const wind = current.wind_speed_10m;
  const uv = current.uv_index;
  const isDay = current.is_day;
  const code = current.weather_code;
  const maxTemp = daily?.temperature_2m_max?.[0] ?? temp;
  const minTemp = daily?.temperature_2m_min?.[0] ?? temp;
  const rainProb = daily?.precipitation_probability_max?.[0] ?? 0;

  const layers = [];
  const accessories = [];
  const footwear = [];
  let summary;
  let comfort = 'comfortable';

  const effectiveTemp = feelsLike ?? temp;

  if (effectiveTemp >= 32) {
    layers.push('Light breathable cotton tee', 'Shorts or linen pants', 'Optional light overshirt for AC');
    footwear.push('Sandals or breathable sneakers');
    summary = 'Hot day — keep it minimal and airy.';
    comfort = 'hot';
  } else if (effectiveTemp >= 25) {
    layers.push('Light cotton top', 'Shorts or light trousers', 'Optional cardigan for evening');
    footwear.push('Sneakers or loafers');
    summary = 'Warm and pleasant — light summer layers work well.';
  } else if (effectiveTemp >= 18) {
    layers.push('Long-sleeve shirt or light sweater', 'Jeans or chinos', 'Light jacket on standby');
    footwear.push('Sneakers or ankle boots');
    summary = 'Mild weather — versatile layers for changing temps.';
  } else if (effectiveTemp >= 10) {
    layers.push('Warm sweater or fleece', 'Jeans or warm trousers', 'Medium jacket or coat');
    footwear.push('Closed-toe shoes or boots');
    summary = 'Cool day — layer up for comfort.';
    comfort = 'cool';
  } else if (effectiveTemp >= 0) {
    layers.push('Thermal base layer', 'Wool sweater', 'Insulated winter coat', 'Scarf');
    footwear.push('Warm boots');
    summary = 'Cold conditions — prioritize warmth and insulation.';
    comfort = 'cold';
  } else {
    layers.push('Heavy thermal layers', 'Down jacket', 'Insulated pants', 'Hat, gloves, scarf');
    footwear.push('Insulated waterproof boots');
    summary = 'Freezing — full winter gear essential.';
    comfort = 'freezing';
  }

  if (rainProb > 50 || [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    accessories.push('Waterproof jacket or raincoat', 'Compact umbrella');
    if (!footwear.some((f) => f.includes('waterproof'))) {
      footwear.push('Waterproof shoes');
    }
    summary += ' Rain gear recommended.';
  }

  if ([95, 96, 99].includes(code)) {
    accessories.push('Avoid metal accessories outdoors', 'Stay indoors if possible');
    summary = 'Storm conditions — prioritize safety over style.';
  }

  if (uv >= 6 && isDay) {
    accessories.push('Wide-brim hat', 'UV-blocking sunglasses', 'SPF protection');
  } else if (uv >= 3 && isDay) {
    accessories.push('Sunglasses', 'Light cap');
  }

  if (wind >= 30) {
    accessories.push('Windbreaker layer', 'Secure hat or skip loose scarves');
    summary += ' Windy — choose fitted outer layers.';
  }

  if (humidity > 80 && effectiveTemp >= 25) {
    layers[0] = layers[0]?.replace('cotton', 'moisture-wicking') ?? 'Moisture-wicking top';
    summary += ' High humidity — choose breathable fabrics.';
  }

  const tempSwing = maxTemp - minTemp;
  if (tempSwing > 10) {
    accessories.push('Layer you can remove midday');
    summary += ` Temperature swings ${Math.round(minTemp)}°–${Math.round(maxTemp)}° — dress in layers.`;
  }

  return {
    layers,
    accessories,
    footwear,
    summary,
    comfort,
    effectiveTemp: Math.round(effectiveTemp),
  };
}
