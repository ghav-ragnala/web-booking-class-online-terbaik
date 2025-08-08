import React, { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import SummaryChartSection from "../components/SummaryChartsSection";
import StatsCard from "../components/StatsCard";
import RecentBookings from "../components/RecentBookings";
import NewUsers from "../components/NewUsers";
import AOS from "aos";
import "aos/dist/aos.css";
import { BookOpen, Users, Clock, CheckCircle } from "lucide-react";

const DashboardAdmin = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    acceptedBookings: 0,
    completedBookings: 0,
    rejectedBookings: 0,
    totalUsers: 0,
  });

  const [pieData, setPieData] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [newUsers, setNewUsers] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 600, offset: 0, once: true });

    const fetchStats = async () => {
      try {
        const { data: bookings } = await supabase.from("bookings").select("status");
        const { data: users } = await supabase.from("users").select("id").eq("role", "user");

        if (bookings) {
          const grouped = bookings.reduce(
            (acc, item) => {
              acc[item.status] = (acc[item.status] || 0) + 1;
              acc.total += 1;
              return acc;
            },
            { pending: 0, accepted: 0, completed: 0, rejected: 0, total: 0 }
          );

          setStats({
            totalBookings: grouped.total,
            pendingBookings: grouped.pending,
            acceptedBookings: grouped.accepted,
            completedBookings: grouped.completed,
            rejectedBookings: grouped.rejected,
            totalUsers: users?.length || 0,
          });

          setPieData([
            { label: "Pending", value: grouped.pending },
            { label: "Diterima", value: grouped.accepted },
            { label: "Selesai", value: grouped.completed },
            { label: "Ditolak", value: grouped.rejected },
          ]);
        }
      } catch (error) {
        console.error("Error fetching stats:", error.message);
      }
    };

    const fetchRecentBookings = async () => {
      try {
        const { data } = await supabase
          .from("bookings")
          .select("id, class_name, user_id, date, status")
          .order("date", { ascending: false })
          .limit(5);

        if (data) setRecentBookings(data);
      } catch (error) {
        console.error("Error fetching recent bookings:", error.message);
      }
    };

    const fetchNewUsers = async () => {
      try {
        const { data } = await supabase
          .from("users")
          .select("username, created_at")
          .eq("role", "user")
          .order("created_at", { ascending: false })
          .limit(5);

        if (data) {
          const formatted = data.map((user) => ({
            name: user.username,
            date: new Date(user.created_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
            }),
          }));
          setNewUsers(formatted);
        }
      } catch (error) {
        console.error("Error fetching new users:", error.message);
      }
    };

    fetchStats();
    fetchRecentBookings();
    fetchNewUsers();
  }, []); 

  return (
    <div className="flex-1 p-6 sm:px-8 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto space-y-10">
        <div className="text-center sm:text-left" data-aos="fade-down">
          <h1 className="text-4xl font-bold text-indigo-600 dark:text-blue-400">
            Selamat Datang di Dashboard Admin
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-2">
            Kelola data pengguna, kelas, dan laporan pemesanan dari satu tempat.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div data-aos="fade-up">
            <StatsCard
              title="Total Bookings"
              value={stats.totalBookings}
              icon={<BookOpen />}
              color="bg-indigo-100 text-indigo-600 border border-indigo-200 dark:bg-indigo-900 dark:text-indigo-200 dark:border-indigo-700"
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <StatsCard
              title="Pending"
              value={stats.pendingBookings}
              icon={<Clock />}
              color="bg-yellow-100 text-yellow-800 border border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-700"
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <StatsCard
              title="Selesai"
              value={stats.completedBookings}
              icon={<CheckCircle />}
              color="bg-green-100 text-green-600 border border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700"
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="300">
            <StatsCard
              title="Total Users"
              value={stats.totalUsers}
              icon={<Users />}
              color="bg-cyan-100 text-cyan-600 border border-cyan-200 dark:bg-cyan-900 dark:text-cyan-200 dark:border-cyan-700"
            />
          </div>
        </div>


        <div className="w-full" data-aos="fade-up" data-aos-delay="400">
          <SummaryChartSection data={pieData} />
        </div>


        <div className="grid grid-cols-1 gap-6">
            <div data-aos="fade-up" data-aos-delay="400">
                <RecentBookings recentBookings={recentBookings} />
            </div>

                <NewUsers users={newUsers} />

        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;
