"use client"

import type React from "react"

import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge, Pin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface WeatherDisplayProps {
  weather: {
    name: string
    sys: { country: string }
    main: {
      temp: number
      feels_like: number
      humidity: number
      pressure: number
    }
    weather: Array<{
      main: string
      description: string
      icon: string
    }>
    wind: { speed: number }
    visibility: number
  }
  onTogglePin: () => void
  isPinned: boolean
}

export default function WeatherDisplay({ weather, onTogglePin, isPinned }: WeatherDisplayProps) {
  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      "01d": <Sun size={64} className="text-yellow-300 animate-float" />,
      "01n": <Sun size={64} className="text-gray-300 animate-float" />,
      "02d": <Cloud size={64} className="text-gray-300 animate-float" />,
      "02n": <Cloud size={64} className="text-gray-400 animate-float" />,
      "03d": <Cloud size={64} className="text-gray-400 animate-float" />,
      "03n": <Cloud size={64} className="text-gray-500 animate-float" />,
      "04d": <Cloud size={64} className="text-gray-500 animate-float" />,
      "04n": <Cloud size={64} className="text-gray-600 animate-float" />,
      "09d": <CloudRain size={64} className="text-blue-300 animate-float" />,
      "09n": <CloudRain size={64} className="text-blue-400 animate-float" />,
      "10d": <CloudRain size={64} className="text-blue-400 animate-float" />,
      "10n": <CloudRain size={64} className="text-blue-500 animate-float" />,
      "11d": <CloudRain size={64} className="text-blue-600 animate-float" />,
      "11n": <CloudRain size={64} className="text-blue-700 animate-float" />,
    }
    return iconMap[iconCode] || <Cloud size={64} className="text-gray-300 animate-float" />
  }

  return (
    <div className="grid md:grid-cols-3 gap-6 mb-8">
      {/* Main Weather Card */}
      <Card className="md:col-span-2 bg-white/95 backdrop-blur border-0 shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-4xl font-bold text-gray-800">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-gray-600 capitalize mt-2">{weather.weather[0].description}</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            {getWeatherIcon(weather.weather[0].icon)}
            <Button
              onClick={onTogglePin}
              variant="ghost"
              size="sm"
              className={`transition-all duration-300 ${isPinned ? "text-yellow-500 animate-pulse-glow" : "text-gray-400 hover:text-yellow-500"}`}
            >
              <Pin size={20} fill={isPinned ? "currentColor" : "none"} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Nhiệt độ</p>
            <p className="text-5xl font-bold text-blue-600">{Math.round(weather.main.temp)}°C</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Cảm giác như</p>
            <p className="text-3xl font-semibold text-gray-700">{Math.round(weather.main.feels_like)}°C</p>
          </div>
        </div>
      </Card>

      {/* Details Card */}
      <Card className="bg-white/95 backdrop-blur border-0 shadow-xl p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
        <h3 className="font-bold text-gray-800 mb-4">Chi tiết</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-300">
            <Droplets size={20} className="text-blue-500" />
            <div>
              <p className="text-gray-600 text-sm">Độ ẩm</p>
              <p className="font-semibold text-gray-800">{weather.main.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-300">
            <Wind size={20} className="text-blue-500" />
            <div>
              <p className="text-gray-600 text-sm">Gió</p>
              <p className="font-semibold text-gray-800">{weather.wind.speed} m/s</p>
            </div>
          </div>
          <div className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-300">
            <Eye size={20} className="text-blue-500" />
            <div>
              <p className="text-gray-600 text-sm">Tầm nhìn</p>
              <p className="font-semibold text-gray-800">{(weather.visibility / 1000).toFixed(1)} km</p>
            </div>
          </div>
          <div className="flex items-center gap-3 hover:translate-x-1 transition-transform duration-300">
            <Gauge size={20} className="text-blue-500" />
            <div>
              <p className="text-gray-600 text-sm">Áp suất</p>
              <p className="font-semibold text-gray-800">{weather.main.pressure} hPa</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
