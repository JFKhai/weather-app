import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const city = searchParams.get("city")
  const type = searchParams.get("type") // "current" or "forecast"

  if (!city) {
    return NextResponse.json({ error: "City parameter is required" }, { status: 400 })
  }

  const API_KEY = process.env.OPENWEATHER_API_KEY

  if (!API_KEY) {
    return NextResponse.json(
      { error: "API key not configured. Please add OPENWEATHER_API_KEY to environment variables." },
      { status: 500 },
    )
  }

  try {
    if (type === "forecast") {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=vi`,
      )

      if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 401) {
          throw new Error("Invalid API key. Please check your OpenWeatherMap API key.")
        }
        throw new Error(errorData.message || "City not found")
      }

      const data = await response.json()
      return NextResponse.json(data)
    } else {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`,
      )

      if (!response.ok) {
        const errorData = await response.json()
        if (response.status === 401) {
          throw new Error("Invalid API key. Please check your OpenWeatherMap API key.")
        }
        throw new Error(errorData.message || "City not found")
      }

      const data = await response.json()
      return NextResponse.json(data)
    }
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch weather data" },
      { status: 500 },
    )
  }
}
