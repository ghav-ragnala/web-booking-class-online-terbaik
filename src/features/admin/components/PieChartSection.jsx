import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 text-sm">
        <p className="font-semibold text-indigo-600 dark:text-blue-400 mb-1">
          {payload[0].name}
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          Total: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

const PieChartSection = ({ data }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    checkTheme();

    window.addEventListener('resize', handleResize);

    const observer = new MutationObserver(() => checkTheme());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[300px] flex items-center justify-center">
        <p>Tidak ada data untuk ditampilkan.</p>
      </div>
    );
  }

  const COLORS_MAPPING = isDarkMode ? {
    "Pending": "#FCD34D", 
    "Diterima": "#4ADE80", 
    "Selesai": "#60A5FA",  
    "Ditolak": "#F87171",  
  } : {
    "Pending": "#FBBF24", 
    "Diterima": "#22C55E", 
    "Selesai": "#3B82F6", 
    "Ditolak": "#EF4444",  
  };

  const legendTextColor = isDarkMode ? "#E5E7EB" : "#334155";
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[300px] transition-colors duration-300">
      <h2 className="text-lg sm:text-xl font-bold mb-6 text-indigo-600 dark:text-blue-400">
        Statistik Status Booking
      </h2>
      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%" key={windowWidth}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius="70%"
              labelLine={false}
              label={({ percent }) =>
                percent > 0 ? `${(percent * 100).toFixed(0)}%` : ""
              }
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS_MAPPING[entry.label] || "#9CA3AF"} 
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              align="center"
              wrapperStyle={{
                fontSize: "14px",
                color: legendTextColor,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PieChartSection;
