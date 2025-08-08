import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { supabase } from "../../../lib/supabaseClient";
import AuthWrapper from "../components/AuthWrapper";
import { X } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    const { username, email, password } = formData;

    if (!username || !email || !password) {
      setErrorMsg("Semua field harus diisi.");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signUp({ email, password });

      if (error) {
        setErrorMsg(error.message);
        setLoading(false);
        return;
      }

      const { error: insertError } = await supabase.from("users").insert([
        {
          id: data.user.id,
          email,
          username,
          role: "user",
        },
      ]);

      if (insertError) {
        setErrorMsg(insertError.message);
        await supabase.auth.admin.deleteUser(data.user.id);
        setLoading(false);
        return;
      }

      setSuccessMsg("Registrasi berhasil! Silakan periksa email Anda untuk verifikasi.");
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      setErrorMsg("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <h2 className="text-xl sm:text-2xl font-extrabold mb-6 text-center text-gray-900 dark:text-gray-100">
        Daftar Akun BCOT
      </h2>

      {errorMsg && (
        <div className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 p-3 rounded mb-4 text-sm sm:text-base flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg("")} className="ml-4">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {successMsg && (
        <div className="bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 p-3 rounded mb-4 text-sm sm:text-base">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base text-gray-700 dark:text-gray-200">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 transition text-base bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            placeholder="Nama pengguna"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base text-gray-700 dark:text-gray-200">
            Email
          </label>
          <input
            type="email"
            name="email"
            pattern="[a-zA-Z0-9._%+\-]+@gmail\.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 transition text-base bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            placeholder="you@gmail.com"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium text-sm sm:text-base text-gray-700 dark:text-gray-200">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 transition text-base bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            placeholder="••••••••"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-full transition-colors dark:bg-blue-500 dark:hover:bg-blue-400"
        >
          {loading ? "Mendaftarkan..." : "Register"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Sudah punya akun?{" "}
        <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
          Login sekarang
        </Link>
      </p>
    </AuthWrapper>
  );
};

export default Register;
