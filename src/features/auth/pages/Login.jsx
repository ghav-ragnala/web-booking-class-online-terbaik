import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { supabase } from "../../../lib/supabaseClient";
import AuthWrapper from "../components/AuthWrapper";
import { X } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const { email, password } = form;

    if (!email.endsWith("@gmail.com")) {
      setErrorMsg("Email harus menggunakan domain @gmail.com");
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setErrorMsg(
          error.message.includes("Invalid login credentials")
            ? "Email atau password salah. Silakan coba lagi."
            : "Terjadi kesalahan saat login. Silakan coba beberapa saat lagi."
        );
        setLoading(false);
        return;
      }

      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (userError) {
        setErrorMsg("Gagal mendapatkan data pengguna.");
        setLoading(false);
        return;
      }

      navigate(userData.role === "admin" ? "/admin" : "/dashboard");
    } catch {
      setErrorMsg("Terjadi kesalahan tak terduga.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthWrapper>
      <h2 className="text-xl sm:text-2xl font-extrabold mb-6 text-center text-gray-900 dark:text-gray-100">
        Login ke BCOT
      </h2>

      {errorMsg && (
        <div className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 p-3 rounded mb-4 text-sm sm:text-base flex items-center justify-between">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg("")} className="ml-4">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block mb-1 font-medium text-sm sm:text-base text-gray-700 dark:text-gray-200">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400 transition text-base bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
            placeholder="you@gmail.com"
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="block mb-1 font-medium text-sm sm:text-base text-gray-700 dark:text-gray-200">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={form.password}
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
          {loading ? "Masuk..." : "Login"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
        Belum punya akun?{" "}
        <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
          Daftar sekarang
        </Link>
      </p>
    </AuthWrapper>
  );
};

export default Login;
