import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

// Custom Tooltip untuk memberikan tampilan yang lebih baik
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 text-xs sm:text-sm">
        <p className="font-semibold text-blue-600 dark:text-blue-400 mb-1">{label}</p>
        <p className="text-gray-700 dark:text-gray-300">Total Bookings: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

const BarChartSection = ({ data }) => {
  // State untuk melacak tema, agar warna grafik bisa dinamis
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Memeriksa tema saat komponen di-mount
    const checkTheme = () => {
      const isDark = document.documentElement.classList.contains('dark');
      setIsDarkMode(isDark);
    };

    checkTheme();

    // Listener untuk perubahan tema
    const observer = new MutationObserver(() => checkTheme());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[250px] sm:min-h-[300px] flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
          Tidak ada data untuk ditampilkan.
        </p>
      </div>
    );
  }

  // Menentukan warna berdasarkan tema saat ini
  const gridStrokeColor = isDarkMode ? "#4b5563" : "#E5E7EB";
  const axisFillColor = isDarkMode ? "#d1d5db" : "#6B7280";
  const barFillColor = isDarkMode ? "#60A5FA" : "#2563EB"; // Biru yang kontras (blue-600)
  const labelFillColor = isDarkMode ? "#E5E7EB" : "#1F2937";

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[250px] sm:min-h-[300px] transition-colors duration-300">
      <h2 className="text-lg sm:text-xl font-bold mb-6 text-indigo-600 dark:text-blue-400">
        Bookings 7 Hari Terakhir
      </h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 15, right: 15, left: -5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
          <XAxis
            dataKey="day"
            tick={{ fill: axisFillColor, fontSize: 10 }}
            interval={0}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fill: axisFillColor, fontSize: 10 }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: isDarkMode ? "#4b5563" : "#f3f4f6", stroke: 'none' }} />
          <Bar dataKey="count" fill={barFillColor} radius={[6, 6, 0, 0]}>
            <LabelList
              dataKey="count"
              position="top"
              fill={labelFillColor}
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartSection;
