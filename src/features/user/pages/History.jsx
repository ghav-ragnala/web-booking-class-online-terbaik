import React, { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabaseClient"; 
import AOS from "aos";
import "aos/dist/aos.css";
import { Calendar, CheckCircle, Clock, LoaderCircle, XCircle } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const History = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); 

  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
    fetchBookings(filterStatus);
  }, [filterStatus]); 

  useEffect(() => {
    AOS.refresh();
  }, [bookings]);

  const fetchBookings = async (statusFilter) => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setModalMessage("Silakan login terlebih dahulu.");
      setShowModal(true);
      setLoading(false);
      return;
    }

    let query = supabase
      .from("bookings")
      .select("*")
      .eq("user_id", user.id);

    if (statusFilter !== "all") {
      query = query.eq("status", statusFilter);
    }
    

    const { data, error } = await query
      .order("date", { ascending: false }); 

    if (error) {
      console.error("Gagal mengambil data:", error);
      setBookings([]);
    } else {
      setBookings(data);
    }
    setLoading(false);
    setCurrentPage(1); 
  };

  const handleFilterChange = (event) => {
    setFilterStatus(event.target.value);
  };

  const totalPages = Math.ceil(bookings.length / ITEMS_PER_PAGE);
  const currentData = bookings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-700 dark:bg-green-300/20 dark:text-green-300";
      case "rejected":
        return "bg-red-100 text-red-600 dark:bg-red-300/20 dark:text-red-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-300/20 dark:text-yellow-400";
      case "completed":
        return "bg-blue-100 text-blue-700 dark:bg-blue-300/20 dark:text-blue-300";
      default:
        console.error(`Status tidak terduga ditemukan: ${status}`);
        return "bg-gray-100 text-gray-700 dark:bg-gray-300/20 dark:text-gray-300";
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
        return "Semua";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-4 py-6 text-gray-800 dark:text-gray-200 transition-colors duration-300 rounded-2xl shadow-sm">
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-4">
        <div data-aos="fade-down" className="flex flex-col sm:flex-row items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-blue-400 text-center sm:text-left mb-4 sm:mb-0">
            <div className="flex items-center justify-center sm:justify-start">
              <Calendar className="w-7 h-7 mr-2" />
              Riwayat Booking Kelas
            </div>
          </h2>

          <div data-aos="fade-left" data-aos-delay="200" className="flex items-center space-x-2">
            <label htmlFor="filter-status" className="font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">Filter Status:</label>
            <select 
              id="filter-status"
              value={filterStatus}
              onChange={handleFilterChange}
              className="w-48 px-4 py-2 rounded-full font-semibold transition-colors duration-200 bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:focus:ring-blue-400"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu</option>
              <option value="accepted">Diterima</option>
              <option value="rejected">Ditolak</option>
              <option value="completed">Selesai</option>
            </select>
          </div>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-10 text-indigo-600 dark:text-blue-400">
            <LoaderCircle className="animate-spin w-6 h-6 mr-2" />
            Memuat data...
          </div>
        ) : (
          <>
            <div className="w-full overflow-x-auto rounded-xl shadow-md hidden md:block" data-aos="fade-up" data-aos-delay="200">
              <table className="w-full text-sm text-left text-gray-700 dark:text-gray-200">
                <thead className="bg-indigo-600 text-white">
                  <tr className="rounded-t-xl">
                    <th className="px-4 py-3 font-semibold whitespace-nowrap rounded-tl-xl">No.</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Nama Kelas</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">Tanggal</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap rounded-tr-xl">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                  {currentData.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-6 text-gray-500 dark:text-gray-400">
                        Tidak ada data booking dengan status '{getStatusText(filterStatus)}' ditemukan.
                      </td>
                    </tr>
                  ) : (
                    currentData.map((item, index) => (
                      <tr
                        key={item.id}
                        data-aos="fade-up"
                        data-aos-delay={100 + index * 50}
                        data-aos-duration="600"
                        className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <td className="px-4 py-3 whitespace-nowrap font-medium text-gray-900 dark:text-white">
                          {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}.
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-gray-700 dark:text-gray-300">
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
                            className={`inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full font-medium transition ${getStatusClasses(item.status)}`}
                          >
                            {getStatusIcon(item.status)}
                            {getStatusText(item.status)}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 md:hidden">
              {currentData.length === 0 ? (
                <div className="text-center py-6 text-gray-500 dark:text-gray-400">
                  Tidak ada data booking dengan status '{getStatusText(filterStatus)}' ditemukan.
                </div>
              ) : (
                currentData.map((item, index) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl shadow-md bg-white dark:bg-gray-800 transition-colors border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-lg font-bold text-indigo-600 dark:text-blue-400">
                        {item.class_name}
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 text-xs rounded-full font-medium transition ${getStatusClasses(item.status)}`}
                      >
                        {getStatusIcon(item.status)}
                        {getStatusText(item.status)}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        <span>
                          {new Date(item.date).toLocaleDateString("id-ID", {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          No. Urut:
                        </span>
                        <span>
                          {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}.
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-6 gap-2 flex-wrap" data-aos="fade-up" data-aos-delay="300">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  disabled={currentPage === 1}
                >
                  Sebelumnya
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => handlePageChange(i + 1)}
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
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="px-4 py-2 border rounded-lg disabled:opacity-50 dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                  disabled={currentPage === totalPages}
                >
                  Berikutnya
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center p-4 z-50 bg-gray-900/50 dark:bg-gray-900/70">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-sm w-full flex items-center gap-4 transition-transform transform-gpu animate-fade-in-up">
            <XCircle className="text-red-500 w-8 h-8" />
            <p className="text-lg font-semibold text-red-600 dark:text-red-400">
              {modalMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
