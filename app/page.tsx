"use client";

import { useState } from "react";
import { Search, AlertCircle, CloudSun } from "lucide-react";
import { getWeatherData } from "../lib/api"; 
import { WeatherResponse } from "../lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CurrentWeather from "@/components/CurrentWeather";
import Forecast from "@/components/Forecast";
import { motion, AnimatePresence } from "framer-motion";

export default function WeatherPage() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError(null); 
    
    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (err: any) {
      setWeather(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FDFCFB] flex flex-col items-center p-6 md:p-12">
      <div className="w-full max-w-4xl space-y-10">
        
        {}
        <header className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 text-purple-600">
            <CloudSun className="h-12 w-12" />
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">IndiWeather</h1>
          </div>
          <p className="text-slate-500 text-lg">Official IMD Weather Insights</p>
        </header>

        {}
        <section className="max-w-md mx-auto w-full">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <Input
                placeholder="Search (e.g., Indore, Mumbai)..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="pl-12 h-12 rounded-2xl border-slate-200 bg-white"
              />
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="h-12 px-8 bg-purple-600 text-white rounded-2xl"
            >
              {loading ? "..." : "Search"}
            </Button>
          </form>
        </section>

        {}
        <div className="min-h-[300px]"> 
          <AnimatePresence mode="wait">
            {error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="max-w-md mx-auto p-5 bg-red-50 border border-red-100 rounded-3xl flex items-start gap-4 text-red-700 shadow-sm"
              >
                <AlertCircle className="h-6 w-6 flex-shrink-0" />
                <div className="space-y-1">
                  <p className="font-bold">Location Error</p>
                  <p className="text-sm">{error}</p>
                </div>
              </motion.div>
            ) : weather ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-8 md:grid-cols-3"
              >
                <div className="md:col-span-2">
                  <CurrentWeather data={weather.current} />
                </div>
                <div className="md:col-span-1">
                  <Forecast data={weather.forecast} />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}