"use client"

import { useState, useEffect } from "react"
import { MapPin, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getEnglishName } from "@/lib/cities"

interface PinnedCity {
  name: string
  temp: number
  description: string
  icon: string
}

interface PinnedCitiesProps {
  cities: string[]
  onSelectCity: (city: string) => void
  onTogglePin: (city: string) => void
  currentCity: string
}

export default function PinnedCities({ cities, onSelectCity, onTogglePin, currentCity }: PinnedCitiesProps) {
  const [pinnedWeather, setPinnedWeather] = useState<PinnedCity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPinnedCitiesWeather = async () => {
      setLoading(true)
      try {
        const weatherData = await Promise.all(
          cities.map(async (city) => {
            const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}&type=current`)
            if (response.ok) {
              const data = await response.json()
              return {
                name: data.name,
                temp: Math.round(data.main.temp),
                description: data.weather[0].description,
                icon: data.weather[0].icon,
              }
            }
            return null
          }),
        )
        setPinnedWeather(weatherData.filter((w) => w !== null) as PinnedCity[])
      } catch (err) {
        console.error("Error fetching pinned cities weather:", err)
      } finally {
        setLoading(false)
      }
    }

    if (cities.length > 0) {
      fetchPinnedCitiesWeather()
    }
  }, [cities])

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: string } = {
      "01d": "☀️",
      "01n": "🌙",
      "02d": "⛅",
      "02n": "☁️",
      "03d": "☁️",
      "03n": "☁️",
      "04d": "☁️",
      "04n": "☁️",
      "09d": "🌧️",
      "09n": "🌧️",
      "10d": "🌧️",
      "10n": "🌧️",
      "11d": "⛈️",
      "11n": "⛈️",
    }
    return iconMap[iconCode] || "☁️"
  }

  if (loading) {
    return (
      <div className="mb-6 text-center text-white">
        <Loader2 size={24} className="inline-block animate-spin" />
      </div>
    )
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <MapPin size={24} />
        Thành phố yêu thích
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {pinnedWeather.map((weather) => (
          <Card
            key={weather.name}
            className={`bg-white/95 backdrop-blur border-0 shadow-lg p-4 cursor-pointer transition-all hover:shadow-xl ${
              currentCity === weather.name ? "ring-2 ring-yellow-300" : ""
            }`}
            onClick={() => onSelectCity(weather.name)}
          >
            <div className="text-center">
              <p className="font-semibold text-gray-800 text-sm mb-2 truncate">{weather.name}</p>
              <p className="text-3xl mb-2">{getWeatherIcon(weather.icon)}</p>
              <p className="text-2xl font-bold text-blue-600 mb-1">{weather.temp}°</p>
              <p className="text-xs text-gray-600 capitalize mb-3 line-clamp-2">{weather.description}</p>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation()
                  onTogglePin(getEnglishName(weather.name))
                }}
                className="w-full text-xs h-7"
              >
                Bỏ PIN
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
