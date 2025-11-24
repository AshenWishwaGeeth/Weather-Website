export async function fetchWeatherData(city: string) {
  try {
    const res = await fetch("/api/weather", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location: city }),
    });
    const data = await res.json();
    if (data.error) {
      return { error: data.error };
    } else {
      return {
        city: data.name,
        country: data.sys?.country || "",
        temperature: `${Math.round(data.main.temp)}°C`,
        feels_like: `${Math.round(data.main.feels_like)}°C`,
        temp_min: `${Math.round(data.main.temp_min)}°C`,
        temp_max: `${Math.round(data.main.temp_max)}°C`,
        description: data.weather?.[0]?.description || "",
        icon: data.weather?.[0]?.icon || "",
        humidity: `${data.main.humidity}%`,
        wind_speed: `${data.wind.speed} km/h`,
        wind_deg: `${data.wind.deg}°`,
        pressure: `${data.main.pressure} hPa`,
        visibility: `${(data.visibility / 1000).toFixed(1)} km`,
        clouds: `${data.clouds.all}%`,
        sunrise: data.sys?.sunrise ? new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--",
        sunset: data.sys?.sunset ? new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--",
      };
    }
  } catch {
    return { error: "Failed to fetch weather" };
  }
}
