"use client";

import { motion } from "framer-motion";
import { WeatherData } from "@/lib/types";
import { Droplets, Wind, Thermometer } from "lucide-react";

export default function CurrentWeather({ data }: { data: WeatherData }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="relative overflow-hidden rounded-2xl bg-white/60 p-8 shadow-xl backdrop-blur-md border border-white/50">
        {}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary tracking-tight">
            {data.name}, {data.sys.country}
          </h2>
          <p className="text-muted-foreground capitalize mt-1 text-sm font-medium">
            {data.weather[0].description}
          </p>
        </div>

        {}
        <div className="my-8 flex justify-center items-center gap-6">
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
            alt="Weather Icon"
            className="w-28 h-28 drop-shadow-lg"
          />
          <span className="text-7xl font-extrabold text-foreground tracking-tighter">
            {Math.round(data.main.temp)}°
          </span>
        </div>

        {}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/5">
          <StatBox icon={Droplets} label="Humidity" value={`${data.main.humidity}%`} color="text-blue-500" />
          <StatBox icon={Wind} label="Wind" value={`${data.wind.speed} m/s`} color="text-teal-500" />
          <StatBox icon={Thermometer} label="Feels Like" value={`${Math.round(data.main.feels_like)}°`} color="text-rose-500" />
        </div>
      </div>
    </motion.div>
  );
}

function StatBox({ icon: Icon, label, value, color }: any) {
  return (
    <div className="flex flex-col items-center gap-1">
      <Icon className={`h-5 w-5 ${color}`} />
      <span className="text-sm font-bold text-foreground">{value}</span>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}