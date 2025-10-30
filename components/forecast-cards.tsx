"use client"

import type React from "react"

import { Cloud, CloudRain, Sun } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ForecastCardsProps {
  forecast: {
    list: Array<{
      dt: number
      main: { temp_max: number; temp_min: number; feels_like: number }
      weather: Array<{ main: string; icon: string }>
    }>
  }
}

export default function ForecastCards({ forecast }: ForecastCardsProps) {
  // Get daily forecast (every 8th item = 24 hours)
  const dailyForecast = forecast.list.filter((_, index) => index % 8 === 0).slice(0, 5)

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: React.ReactNode } = {
      "01d": <Sun size={32} className="text-yellow-300" />,
      "01n": <Sun size={32} className="text-gray-300" />,
      "02d": <Cloud size={32} className="text-gray-300" />,
      "02n": <Cloud size={32} className="text-gray-400" />,
      "03d": <Cloud size={32} className="text-gray-400" />,
      "03n": <Cloud size={32} className="text-gray-500" />,
      "04d": <Cloud size={32} className="text-gray-500" />,
      "04n": <Cloud size={32} className="text-gray-600" />,
      "09d": <CloudRain size={32} className="text-blue-300" />,
      "09n": <CloudRain size={32} className="text-blue-400" />,
      "10d": <CloudRain size={32} className="text-blue-400" />,
      "10n": <CloudRain size={32} className="text-blue-500" />,
      "11d": <CloudRain size={32} className="text-blue-600" />,
      "11n": <CloudRain size={32} className="text-blue-700" />,
    }
    return iconMap[iconCode] || <Cloud size={32} className="text-gray-300" />
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString("vi-VN", { weekday: "short", month: "short", day: "numeric" })
  }

  return (
    <div>
      <h3 className="text-2xl font-bold text-white mb-4">Dự báo 5 ngày</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {dailyForecast.map((day, index) => (
          <Card
            key={index}
            className="bg-white/95 backdrop-blur border-0 shadow-lg p-4 text-center hover:shadow-xl transition-shadow"
          >
            <p className="font-semibold text-gray-700 mb-3">{formatDate(day.dt)}</p>
            <div className="flex justify-center mb-3">{getWeatherIcon(day.weather[0].icon)}</div>
            <p className="text-sm text-gray-600 capitalize mb-3">{day.weather[0].main}</p>
            <div className="flex justify-center gap-2 mb-2">
              <div>
                <p className="text-xs text-gray-600">Max</p>
                <p className="font-bold text-blue-600">{Math.round(day.main.temp_max)}°</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Min</p>
                <p className="font-bold text-gray-600">{Math.round(day.main.temp_min)}°</p>
              </div>
            </div>
            <div className="border-t pt-2">
              <p className="text-xs text-gray-600">Feels Like</p>
              <p className="font-bold text-orange-500">{Math.round(day.main.feels_like)}°</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
