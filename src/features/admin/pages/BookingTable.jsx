import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient";
import AOS from "aos";
import "aos/dist/aos.css";

const AdminBookingTable = () => {
  const [bookings, setBookings] = useState([]);
  
  const statusMappings = {
    'menunggu': {
      label: 'Menunggu',
      bg: "bg-yellow-100 dark:bg-yellow-800",
      text: "text-yellow-800 dark:text-yellow-200",
    },
    'pending': {
      label: 'Pending',
      bg: "bg-yellow-100 dark:bg-yellow-800",
      text: "text-yellow-800 dark:text-yellow-200",
    },
    'accepted': {
      label: 'Accepted',
      bg: "bg-blue-100 dark:bg-blue-800",
      text: "text-blue-600 dark:text-blue-200",
    },
    'completed': {
      label: 'Completed',
      bg: "bg-green-100 dark:bg-green-800",
      text: "text-green-600 dark:text-green-200",
    },
    'rejected': {
      label: 'Rejected',
      bg: "bg-red-100 dark:bg-red-800",
      text: "text-red-600 dark:text-red-200",
    },
  };

  const getStatusDisplay = (status) => {
    const normalizedStatus = status?.toLowerCase().trim();
    return statusMappings[normalizedStatus] || {
      label: status || 'Lainnya', 
      bg: "bg-gray-200 dark:bg-gray-700",
      text: "text-gray-600 dark:text-gray-300",
    };
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  const fetchBookings = async () => {
    const { data, error } = await supabase
      .from("bookings")
      .select("id, class_name, date, status, created_at, user_email")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Gagal ambil data booking:", error.message);
    } else {
      setBookings(data);
    }
  };

  const handleUpdateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from("bookings")
      .update({ status: newStatus })
      .eq("id", id);
    if (error) {
      console.error("Gagal update status:", error.message);
    } else {
      fetchBookings();
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin hapus booking ini?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("bookings").delete().eq("id", id);
    if (error) {
      console.error("Gagal hapus booking:", error.message);
    } else {
      fetchBookings();
    }
  };

  const autoCompleteBookings = async () => {
    const today = new Date().toISOString();

    const { error } = await supabase
      .from("bookings")
      .update({ status: "completed" })
      .lt("date", today)
      .eq("status", "accepted");

    if (error) {
      console.error("Gagal auto-update completed:", error.message);
    }
  };

  useEffect(() => {
    const run = async () => {
      await autoCompleteBookings();
      await fetchBookings();
      AOS.init({ duration: 800, once: true });
    };
    run();
  }, []);

  return (
    <div className="w-full px-4 py-6 sm:px-6 sm:py-8 bg-white dark:bg-gray-900 shadow-lg rounded-2xl max-w-7xl mx-auto transition-colors" data-aos="fade-up">
      <h2 className="text-2xl font-bold mb-4 text-indigo-600 dark:text-blue-400">
        Daftar Booking Kelas
      </h2>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto max-h-[80vh] sm:max-h-[85vh]">
          <table className="min-w-[800px] w-full text-sm text-left text-gray-800 dark:text-gray-100">
            <thead className="bg-indigo-600 text-white dark:bg-indigo-700 dark:text-gray-100 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 min-w-[50px]">No.</th>
                <th className="px-4 py-3 min-w-[180px]">Email</th>
                <th className="px-4 py-3 min-w-[140px]">Kelas</th>
                <th className="px-4 py-3 min-w-[100px]">Tanggal</th>
                <th className="px-4 py-3 min-w-[100px]">Status</th>
                <th className="px-4 py-3 min-w-[220px]">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((item, index) => {
                const statusDisplay = getStatusDisplay(item.status);
                const normalizedStatus = item.status?.toLowerCase().trim();
                return (
                  <tr
                    key={item.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                  >
                    <td className="px-4 py-2 whitespace-nowrap text-gray-700 dark:text-gray-200">{index + 1}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {item.user_email || "Tidak diketahui"}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap">{item.class_name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {formatDate(item.date)}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${statusDisplay.bg} ${statusDisplay.text}`}
                      >
                        {statusDisplay.label}
                      </span>
                    </td>
                    <td className="px-4 py-2 space-x-2 whitespace-nowrap">
                      {/* Gunakan normalizedStatus untuk semua perbandingan */}
                      {(normalizedStatus === "pending" || normalizedStatus === "menunggu") && (
                        <>
                          <button
                            onClick={() => handleUpdateStatus(item.id, "accepted")}
                            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 text-xs"
                          >
                            Terima
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(item.id, "rejected")}
                            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs"
                          >
                            Tolak
                          </button>
                        </>
                      )}
                      {normalizedStatus === "accepted" && (
                        <button
                          onClick={() => handleUpdateStatus(item.id, "rejected")}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-xs"
                        >
                          Tolak
                        </button>
                      )}
                      {normalizedStatus === "completed" && (
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusMappings.completed.bg} ${statusMappings.completed.text}`}>
                          {statusMappings.completed.label}
                        </span>
                      )}
                      {normalizedStatus === "rejected" && (
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusMappings.rejected.bg} ${statusMappings.rejected.text}`}>
                          {statusMappings.rejected.label}
                        </span>
                      )}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600 text-xs"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })}
              {bookings.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-6 text-center text-gray-500 dark:text-gray-400"
                  >
                    Tidak ada data booking.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookingTable;
