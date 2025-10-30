"use client";

import { useState, useEffect } from "react";
import { Cloud } from "lucide-react";
import WeatherDisplay from "@/components/weather-display";
import ForecastCards from "@/components/forecast-cards";
import SearchBar from "@/components/search-bar";
import PinnedCities from "@/components/pinned-cities";
// import { DEFAULT_CITIES_EN } from "@/lib/cities";
import { getEnglishName } from "@/lib/cities";

interface WeatherData {
  name: string;
  sys: { country: string };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: { speed: number };
  visibility: number;
}

interface ForecastData {
  list: Array<{
    dt: number;
    main: { temp_max: number; temp_min: number };
    weather: Array<{ main: string; icon: string }>;
  }>;
}

export default function Home() {
  const [city, setCity] = useState("Hanoi");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pinnedCities, setPinnedCities] = useState<string[]>([]);

  const getBackgroundGradient = () => {
    if (!weather) return "from-blue-400 via-blue-500 to-blue-600";

    const condition = weather.weather[0].main.toLowerCase();
    const gradients: { [key: string]: string } = {
      clear: "from-blue-400 via-cyan-400 to-blue-500",
      clouds: "from-slate-400 via-slate-500 to-slate-600",
      rain: "from-slate-500 via-slate-600 to-slate-700",
      drizzle: "from-slate-400 via-blue-500 to-slate-600",
      thunderstorm: "from-slate-700 via-slate-800 to-slate-900",
      snow: "from-blue-200 via-blue-300 to-blue-400",
      mist: "from-slate-300 via-slate-400 to-slate-500",
      smoke: "from-slate-400 via-slate-500 to-slate-600",
      haze: "from-slate-400 via-slate-500 to-slate-600",
      dust: "from-amber-400 via-amber-500 to-amber-600",
      fog: "from-slate-300 via-slate-400 to-slate-500",
      sand: "from-amber-400 via-amber-500 to-amber-600",
      ash: "from-slate-500 via-slate-600 to-slate-700",
      squall: "from-slate-600 via-slate-700 to-slate-800",
      tornado: "from-slate-700 via-slate-800 to-slate-900",
    };
    return gradients[condition] || "from-blue-400 via-blue-500 to-blue-600";
  };

  // useEffect(() => {
  //   const saved = localStorage.getItem("pinnedCities");
  //   if (saved) {
  //     setPinnedCities(JSON.parse(saved));
  //   } else {
  //     setPinnedCities(DEFAULT_CITIES_EN);
  //     localStorage.setItem("pinnedCities", JSON.stringify(DEFAULT_CITIES_EN));
  //   }
  // }, []);

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    setError("");

    try {
      // Fetch current weather
      const weatherResponse = await fetch(
        `/api/weather?city=${encodeURIComponent(cityName)}&type=current`
      );

      if (!weatherResponse.ok) {
        throw new Error("Không tìm thấy thành phố");
      }

      const weatherData = await weatherResponse.json();
      setWeather(weatherData);

      // Fetch forecast
      const forecastResponse = await fetch(
        `/api/weather?city=${encodeURIComponent(cityName)}&type=forecast`
      );

      if (forecastResponse.ok) {
        const forecastData = await forecastResponse.json();
        setForecast(forecastData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi khi tải dữ liệu");
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (searchCity: string) => {
    if (searchCity.trim()) {
      setCity(searchCity);
      fetchWeather(searchCity);
    }
  };

  const handleTogglePin = (cityName: string) => {
    const englishName = getEnglishName(cityName);
    setPinnedCities((prev) => {
      const updated = prev.includes(englishName)
        ? prev.filter((c) => c !== englishName)
        : [...prev, englishName];
      localStorage.setItem("pinnedCities", JSON.stringify(updated));
      return updated;
    });
  };

  const handleSelectCity = (cityName: string) => {
    setCity(cityName);
    fetchWeather(cityName);
  };

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${getBackgroundGradient()} p-4 md:p-8 transition-all duration-1000`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 animate-fadeInDown">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            WeatherCast
          </h1>
          <p className="text-blue-100 text-lg">
            Kiểm tra thời tiết thực tế ở bất kỳ nơi đâu
          </p>
        </div>

        {/* Search Bar */}
        <div className="animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
          <SearchBar onSearch={handleSearch} loading={loading} />
        </div>

        {pinnedCities.length > 0 && (
          <div
            className="animate-slideInLeft"
            style={{ animationDelay: "0.2s" }}>
            <PinnedCities
              cities={pinnedCities}
              onSelectCity={handleSelectCity}
              onTogglePin={handleTogglePin}
              currentCity={city}
            />
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/90 backdrop-blur text-white p-4 rounded-lg mb-6 text-center animate-fadeInDown">
            {error}
          </div>
        )}

        {/* Weather Display */}
        {loading ? (
          <div className="text-center text-white py-12">
            <div className="inline-block animate-float">
              <Cloud size={48} />
            </div>
            <p className="mt-4 text-lg">Đang tải dữ liệu...</p>
          </div>
        ) : weather ? (
          <>
            <div
              className="animate-fadeInUp"
              style={{ animationDelay: "0.3s" }}>
              <WeatherDisplay
                weather={weather}
                onTogglePin={() => handleTogglePin(weather.name)}
                isPinned={pinnedCities.includes(getEnglishName(weather.name))}
              />
            </div>
            {forecast && (
              <div
                className="animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}>
                <ForecastCards forecast={forecast} />
              </div>
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}
