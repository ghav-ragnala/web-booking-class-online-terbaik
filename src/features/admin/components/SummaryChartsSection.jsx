import React, { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import BarChartSection from "./BarChartSection";
import PieChartSection from "./PieChartSection";

const SummaryChartSection = () => {
  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummaryData = async () => {
      setLoading(true);

      const { data, error } = await supabase.from("bookings").select("*");

      if (error) {
        console.error("Error fetching bookings:", error.message);
        setLoading(false);
        return;
      }

      const statusMap = {
        'pending': 'Pending',
        'accepted': 'Diterima',
        'completed': 'Selesai',
        'rejected': 'Ditolak',
      };

      const statusCount = data.reduce((acc, item) => {
        const status = item.status;
        if (status) {
          const label = statusMap[status.toLowerCase()] || 'Lainnya';
          acc[label] = (acc[label] || 0) + 1;
        }
        return acc;
      }, {});

      const pieChartData = Object.entries(statusCount).map(([label, count]) => ({
        label,
        value: count,
      }));


      const today = new Date();
      const last7Days = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() - (6 - i));
        return date.toISOString().split("T")[0];
      });

      const barChartData = last7Days.map((date) => {
        const count = data.filter((item) =>
          item.created_at?.startsWith(date)
        ).length;

        return {
          day: date.slice(5), 
          count,
        };
      });

      setPieData(pieChartData);
      setBarData(barChartData);
      setLoading(false);
    };

    fetchSummaryData();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-4 text-sm text-gray-500">
        Loading chart data...
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <BarChartSection data={barData} />
      <PieChartSection data={pieData} />
    </div>
  );
};

export default SummaryChartSection;
