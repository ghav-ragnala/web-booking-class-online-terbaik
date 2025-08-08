import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import AOS from "aos";
import "aos/dist/aos.css";
import { CheckCircle, XCircle, CalendarPlus } from "lucide-react";

const BookClass = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    class_name: "",
    date: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const showStatusModal = (message, error = false) => {
    setModalMessage(message);
    setIsError(error);
    setShowModal(true);
    setTimeout(() => {
      setShowModal(false);
      if (!error) {
        navigate("/dashboard");
      }
    }, 3000); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      showStatusModal("Anda belum login.", true);
      return;
    }

    const { error } = await supabase.from("bookings").insert([
      {
        user_id: user.id,
        user_email: user.email,
        class_name: formData.class_name,
        date: formData.date,
        status: "pending", 
      },
    ]);

    if (error) {
      console.error(error);
      showStatusModal("Gagal booking.", true);
    } else {
      showStatusModal("Booking berhasil!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 flex items-center justify-center transition-colors">
      <div
        data-aos="zoom-in"
        className="w-full max-w-xl bg-white dark:bg-gray-800 shadow-xl p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-700 transition-colors"
      >
        <div className="flex flex-col items-center justify-center text-center mb-4">
          <CalendarPlus className="w-8 h-8 mb-2 text-indigo-600 dark:text-blue-400" />
          <h2 className="text-3xl font-extrabold text-indigo-600 dark:text-blue-400">
            Booking Kelas
          </h2>
        </div>
        <p className="text-center mb-6 text-gray-600 dark:text-gray-400">
          Isi formulir di bawah ini untuk membuat booking kelas baru.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-300">
              Nama Kelas
            </label>
            <input
              type="text"
              name="class_name"
              required
              value={formData.class_name}
              onChange={handleChange}
              placeholder="Contoh: Matematika Dasar"
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-300">
              Tanggal
            </label>
            <input
              type="date"
              name="date"
              required
              min={today}
              value={formData.date}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 hover:border-indigo-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-3 rounded-lg hover:from-indigo-700 hover:to-blue-700 transition-colors duration-200 font-semibold"
          >
            Kirim Booking
          </button>
        </form>
      </div>

      {/* Custom Modal for Status Messages */}
      {showModal && (
        <div className={`fixed inset-0 flex items-center justify-center p-4 z-50 ${isError ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl max-w-sm w-full flex items-center gap-4 transition-transform transform-gpu animate-fade-in-up">
            {isError ? (
              <XCircle className="text-red-500 w-8 h-8" />
            ) : (
              <CheckCircle className="text-green-500 w-8 h-8" />
            )}
            <p className={`text-lg font-semibold ${isError ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
              {modalMessage}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookClass;
