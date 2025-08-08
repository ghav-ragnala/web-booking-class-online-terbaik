import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "../../../assets/toga.png";
import { ThemeToggle } from "../../../components/ThemeToggle";
import { Menu, X } from "lucide-react";

const AuthWrapper = ({ children }) => {
  const location = useLocation();
  const isLogin = location.pathname === "/login";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const formVariant = {
    hidden: {
      x: isMobile ? 0 : isLogin ? -100 : 100,
      y: isMobile ? 50 : 0,
      opacity: 0,
    },
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
    },
  };

  const imageVariant = {
    hidden: {
      x: isMobile ? 0 : isLogin ? 100 : -100,
      y: isMobile ? -50 : 0,
      opacity: 0,
    },
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors font-sans">
      <header className="sticky top-0 z-50 h-16 w-full bg-white/90 dark:bg-gray-950/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex justify-between items-center px-4 sm:px-6 shadow-sm">
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="BCOT Logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
            BCOT
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
          <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Beranda
          </Link>
          <Link to={isLogin ? "/register" : "/login"} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {isLogin ? "Register" : "Login"}
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-blue-600 dark:text-blue-400 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="md:hidden px-4 sm:px-6 py-4 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-md absolute w-full top-16 z-40 space-y-2 text-sm text-blue-600 dark:text-blue-400"
        >
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            Beranda
          </Link>
          <Link to={isLogin ? "/register" : "/login"} onClick={() => setIsMenuOpen(false)} className="block p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors">
            {isLogin ? "Register" : "Login"}
          </Link>
        </motion.div>
      )}

      <main className="flex-grow flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className={`relative w-full max-w-6xl h-auto lg:h-[550px] bg-white dark:bg-gray-900 shadow-xl rounded-3xl overflow-hidden flex flex-col ${isLogin ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
          <motion.div
            key={location.pathname + "-image"}
            variants={imageVariant}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 p-10 relative flex flex-col justify-center items-center text-center overflow-hidden"
          >

            <div className="absolute inset-0 bg-black/80"></div>
            <img 
              src={isLogin ? "https://cdn.phenompeople.com/CareerConnectResources/MHSEUS/images/GettyImages-12211943371-1655150502929.png" : "https://media.istockphoto.com/id/1066992318/id/foto/siswa-bekerja-sama-dengan-antusias.jpg?s=170667a&w=0&k=20&c=aTHQbp8BroXIUUEQKUUbZXkNgjTweFEGl3QHvfVkpa4="}
              alt="Ilustrasi" 
              loading="lazy" 
              className="absolute inset-0 w-full h-full object-cover z-0"
              onError={(e) => (e.target.style.display = "none")}
            />

            <div className="relative z-10 text-white">
              <h2 className="text-3xl font-bold text-shadow-md mb-3">
                {isLogin ? "Selamat Datang Kembali!" : "Bergabunglah Bersama Kami!"}
              </h2>
              <p className="max-w-md text-white">
                {isLogin
                  ? "Masuk ke akunmu dan lanjutkan perjalanan belajarmu di BCOT."
                  : "Daftar sekarang dan mulai petualangan belajarmu bersama BCOT."}
              </p>
            </div>
          </motion.div>

          <motion.div
            key={location.pathname}
            variants={formVariant}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7 }}
            className="w-full lg:w-1/2 p-8 flex flex-col justify-center"
          >
            {children}
          </motion.div>
        </div>
      </main>

      <footer className="bg-white dark:bg-gray-900 py-12 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={Logo} alt="BCOT Logo" className="h-10 w-10 object-contain" />
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                BCOT
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Platform booking kelas online terlengkap dengan tutor berkualitas
              dan jadwal fleksibel.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Perusahaan
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Karir
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Bantuan
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Hubungi Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  Dukungan
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8 border-t pt-8 border-gray-200 dark:border-gray-800">
          © 2025 BCOT - All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default AuthWrapper;
