"use client";

import { motion } from "framer-motion";
import { ForecastData } from "@/lib/types";
import { format } from "date-fns";

export default function Forecast({ data }: { data: ForecastData }) {
  
  const daily = data.list.filter((reading) => reading.dt_txt.includes("12:00:00"));

  return (
    <div className="w-full max-w-4xl mx-auto mt-12">
      <h3 className="mb-6 px-1 text-lg font-semibold text-foreground/80">5-Day Outlook</h3>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {daily.map((day, i) => (
          <motion.div
            key={day.dt}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md border border-transparent hover:border-primary/10"
          >
            <span className="text-xs font-bold uppercase text-muted-foreground">
              {format(new Date(day.dt * 1000), "EEE")}
            </span>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
              alt="icon"
              className="my-2 h-10 w-10 opacity-90 transition-transform group-hover:scale-110"
            />
            <span className="text-xl font-bold text-foreground">{Math.round(day.main.temp)}°</span>
            <span className="text-[10px] text-muted-foreground capitalize">
              {day.weather[0].main}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}