"use client";
import React, { useState } from "react";
import { Search, Droplets, Wind, Gauge, Eye, Cloud, Sunrise, Sunset, Thermometer } from "lucide-react";
import { fetchWeatherData } from "./fetchWeather";

export default function WeatherDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setWeather(null);
    const result = await fetchWeatherData(city);
    setWeather(result);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2">
            Weather Dashboard
          </h1>
          <p className="text-slate-400 text-sm md:text-base">Real-time weather information worldwide</p>
        </div>

        {/* Search Box */}
        <form onSubmit={handleFetchWeather} className="mb-10">
          <div className="max-w-2xl mx-auto relative">
            <div className="relative flex items-center">
              <div className="absolute left-4 text-slate-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search for a city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full pl-12 pr-32 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="absolute right-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium shadow-lg shadow-blue-500/30"
              >
                {loading ? "Searching..." : "Search"}
              </button>
            </div>
          </div>
        </form>

        {/* Error Message */}
        {weather?.error && (
          <div className="max-w-2xl mx-auto bg-red-500/10 border border-red-500/50 rounded-xl p-4 text-red-400 text-center">
            {weather.error}
          </div>
        )}

        {/* Weather Card */}
        {weather && !weather.error && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Weather Info */}
            <div className="lg:col-span-1 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-2xl p-6 text-white">
              <div className="flex flex-col items-center justify-center h-full">
                <h2 className="text-3xl font-bold mb-2">{weather.city}</h2>
                <p className="text-blue-100 mb-6">{weather.country}</p>
                
                {weather.icon && (
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
                    alt={weather.description}
                    className="w-32 h-32 drop-shadow-2xl"
                  />
                )}
                
                <p className="text-7xl font-bold my-4">{weather.temperature}</p>
                <p className="text-xl capitalize mb-2">{weather.description}</p>
                <p className="text-blue-100 flex items-center gap-2">
                  <Thermometer size={18} />
                  Feels like {weather.feels_like}
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-500/20 rounded-lg">
                    <Thermometer className="text-blue-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Min / Max</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.temp_min} / {weather.temp_max}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cyan-500/20 rounded-lg">
                    <Droplets className="text-cyan-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Humidity</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.humidity}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <Gauge className="text-purple-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Pressure</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.pressure}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-emerald-500/20 rounded-lg">
                    <Wind className="text-emerald-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Wind Speed</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.wind_speed}</p>
                <p className="text-sm text-slate-400 mt-1">Direction: {weather.wind_deg}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <Eye className="text-indigo-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Visibility</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.visibility}</p>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-blue-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-slate-500/20 rounded-lg">
                    <Cloud className="text-slate-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Clouds</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.clouds}</p>
              </div>

              <div className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-500/30 rounded-xl p-5 hover:border-orange-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-orange-500/30 rounded-lg">
                    <Sunrise className="text-orange-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Sunrise</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.sunrise}</p>
              </div>

              <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl p-5 hover:border-indigo-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-indigo-500/30 rounded-lg">
                    <Sunset className="text-indigo-400" size={20} />
                  </div>
                  <span className="font-medium text-slate-300">Sunset</span>
                </div>
                <p className="text-2xl font-bold text-slate-100">{weather.sunset}</p>
              </div>
            </div>
          </div>
        )}

        {/* Initial State */}
        {!weather && !loading && (
          <div className="text-center py-20">
            <div className="inline-block p-6 bg-slate-800/30 rounded-full mb-6">
              <Search className="text-slate-500" size={48} />
            </div>
            <p className="text-slate-400 text-lg">Enter a city name to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}