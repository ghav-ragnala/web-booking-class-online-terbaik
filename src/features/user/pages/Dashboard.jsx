import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarPlus,
  CheckCircle,
  Clock,
  LoaderCircle,
  XCircle,
  ArrowLeft, 
  ArrowRight, 
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { supabase } from "../../../lib/supabaseClient";

const ITEMS_PER_PAGE = 5;

const UserDashboard = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalItems, setTotalItems] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingCount, setPendingCount] = useState(0);
  const [acceptedCount, setAcceptedCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  const fetchBookings = async (page) => {
    setLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE - 1;

    const { count, error: countError } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if (countError) {
      console.error("Error fetching total count:", countError);
    } else {
      setTotalItems(count || 0);
    }

    const { count: pending, error: pendingError } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "pending");

    if (!pendingError) {
      setPendingCount(pending || 0);
    }

    const { count: accepted, error: acceptedError } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "accepted");

    if (!acceptedError) {
      setAcceptedCount(accepted || 0);
    }

    const { count: rejected, error: rejectedError } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "rejected");

    if (!rejectedError) {
      setRejectedCount(rejected || 0);
    }

    const { count: completed, error: completedError } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("status", "completed");

    if (!completedError) {
      setCompletedCount(completed || 0);
    }

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(startIndex, endIndex);

    if (!error) {
      setBookings(data || []);
    } else {
      console.error("Error fetching bookings:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings(currentPage);
  }, [currentPage]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const getStatusClasses = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700 dark:bg-green-300/20 dark:text-green-300";
      case "completed":
        return "bg-blue-100 text-blue-700 dark:bg-blue-300/20 dark:text-blue-300";
      case "rejected":
        return "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "accepted":
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "accepted":
        return "Diterima";
      case "rejected":
        return "Ditolak";
      case "pending":
        return "Menunggu";
      case "completed":
        return "Selesai";
      default:
        return "Tidak Diketahui";
    }
  };

  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <h1
        className="text-3xl font-bold text-indigo-600 dark:text-blue-400"
        data-aos="fade-right"
      >
        Selamat Datang di Dashboard User
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md border-l-4 border-indigo-500 hover:shadow-lg transition duration-300"
          data-aos="fade-up"
        >
          <h2 className="text-md text-indigo-600 dark:text-indigo-400">
            Total Booking
          </h2>
          <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {totalItems}
          </p>
        </div>
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md border-l-4 border-yellow-500 hover:shadow-lg transition duration-300"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <h2 className="text-md text-yellow-600 dark:text-yellow-400">
            Menunggu
          </h2>
          <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {pendingCount}
          </p>
        </div>
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md border-l-4 border-green-500 hover:shadow-lg transition duration-300"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <h2 className="text-md text-green-600 dark:text-green-400">
            Diterima
          </h2>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            {acceptedCount}
          </p>
        </div>
        <div
          className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md border-l-4 border-red-500 hover:shadow-lg transition duration-300"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h2 className="text-md text-red-600 dark:text-red-400">Ditolak</h2>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">
            {rejectedCount}
          </p>
        </div>
      </div>

      <div data-aos="fade-up" data-aos-delay="400">
        <button
          onClick={() => navigate("/dashboard/book")}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md transition transform hover:scale-105"
        >
          <CalendarPlus className="w-5 h-5" />
          Booking Kelas
        </button>
      </div>


      <div
        className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-md space-y-4"
        data-aos="fade-up"
        data-aos-delay="500"
      >
        <h2 className="text-xl font-semibold text-indigo-600 dark:text-blue-400">
          Riwayat Booking
        </h2>

        {loading ? (
          <div className="flex justify-center items-center py-10 text-indigo-600 dark:text-blue-400">
            <LoaderCircle className="animate-spin w-6 h-6 mr-2" />
            Memuat data...
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-6 space-y-3">
            <p>Belum ada data booking. Yuk booking kelas sekarang!</p>
          </div>
        ) : (
          <>
            <div className="w-full overflow-x-auto hidden md:block">
              <table className="w-full text-sm text-left text-gray-700 dark:text-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap rounded-tl-xl">No.</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Nama Kelas</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Tanggal</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                  {bookings.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900 dark:text-white">
                          {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}.
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900 dark:text-white">
                        {item.class_name}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-700 dark:text-gray-300">
                        {new Date(item.date).toLocaleDateString("id-ID", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full font-medium transition ${getStatusClasses(item.status)}`}
                        >
                          {getStatusIcon(item.status)}
                          {getStatusText(item.status)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-2 md:hidden">
              {bookings.map((item, index) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md p-3 flex justify-between items-center transition duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-2"> 
                    <span className="font-semibold text-gray-800 dark:text-white">
                      {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}. 
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {item.class_name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(item.date).toLocaleDateString("id-ID", {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full font-medium transition ${getStatusClasses(item.status)}`}
                  >
                    {getStatusIcon(item.status)}
                    {getStatusText(item.status)}
                  </span>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                <button
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="hidden md:inline">Sebelumnya</span>
                  <ArrowLeft className="w-4 h-4 md:hidden" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-4 py-2 border rounded-lg transition-colors ${
                      currentPage === i + 1
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-800 border-gray-300 dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="hidden md:inline">Berikutnya</span>
                  <ArrowRight className="w-4 h-4 md:hidden" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
