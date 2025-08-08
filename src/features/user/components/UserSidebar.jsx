import { Home, Book, History, LogOut, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import clsx from "clsx";
import Logo from "./../../../assets/toga.png";

const navItems = [
  { name: "Beranda", path: "/dashboard", icon: <Home size={18} /> },
  { name: "Booking Kelas", path: "/dashboard/book", icon: <Book size={18} /> },
  { name: "Riwayat", path: "/dashboard/history", icon: <History size={18} /> },
];

const UserSidebar = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      await supabase.auth.signOut();
      navigate("/login");
    }
  };

  return (
    <aside
      className={clsx(
        "h-screen fixed z-40 top-0 left-0 flex flex-col justify-between shadow-md transition-all duration-300 ease-in-out",
        "bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200",
        isOpen ? "w-64" : "w-20"
      )}
    >
      <div className={clsx(
        "p-4 border-b border-gray-200 dark:border-gray-700",
        isOpen ? "flex justify-between items-center" : "flex justify-center"
      )}>
        {isOpen && (
          <div className="flex items-center gap-2">
            <img src={Logo} alt="BCOT Logo" className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold tracking-tight">BCOT</span>
          </div>
        )}
        <button
          onClick={onToggle}
          aria-label={isOpen ? "Tutup sidebar" : "Buka sidebar"}
          className={clsx(
            "text-gray-500 hover:text-gray-900 focus:outline-none dark:text-gray-400 dark:hover:text-white",
            !isOpen && "w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          )}
        >
          <Menu size={20} />
        </button>
      </div>

      <nav className="p-4 flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              aria-label={item.name}
              className={clsx(
                "flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm font-medium",
                isActive
                  ? "bg-indigo-600 text-white font-semibold shadow-sm" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-800", 
                !isOpen && "justify-center"
              )}
            >
              {item.icon}
              {isOpen && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={handleLogout}
          aria-label="Logout dari akun"
          className={clsx(
            "flex items-center gap-3 p-2 rounded-lg text-sm font-medium w-full",
            "bg-red-600 text-white hover:bg-red-700 transition-colors",
            !isOpen && "justify-center"
          )}
        >
          <LogOut size={18} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default UserSidebar;
