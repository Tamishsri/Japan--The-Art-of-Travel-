import React from 'react';
import { Cloud, Sun, CloudRain, Snowflake } from 'lucide-react';

interface WeatherWidgetProps {
  regionName: string;
  season: string;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ regionName, season }) => {
  // Mock logic for display purposes
  const getWeather = () => {
    if (season.includes('Winter')) return { icon: Snowflake, temp: '-2°C', label: 'Snowy' };
    if (season.includes('Summer')) return { icon: Sun, temp: '28°C', label: 'Humid' };
    if (season.includes('Spring')) return { icon: Cloud, temp: '18°C', label: 'Mild' };
    return { icon: CloudRain, temp: '15°C', label: 'Rainy' };
  };

  const { icon: Icon, temp, label } = getWeather();

  return (
    <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl flex items-center gap-3 text-white">
      <div className="p-2 bg-white/20 rounded-full">
        <Icon size={20} />
      </div>
      <div>
        <div className="text-sm font-bold">{temp}</div>
        <div className="text-[10px] uppercase tracking-wider opacity-80">{label}</div>
      </div>
    </div>
  );
};

export default WeatherWidget;
