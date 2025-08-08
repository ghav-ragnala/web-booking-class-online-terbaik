import { Book, Home, LogOut, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabaseClient";
import clsx from "clsx";
import Logo from "./../../../assets/toga.png";

const menuItems = [
  { name: "Dashboard", icon: <Home className="w-5 h-5" />, path: "/admin" },
  { name: "Bookings", icon: <Book className="w-5 h-5" />, path: "/admin/bookings" },
];

const AdminSidebar = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (window.confirm("Apakah Anda yakin ingin logout?")) {
      await supabase.auth.signOut();
      navigate("/login");
    }
  };

  return (
    <aside className="h-full flex flex-col justify-between bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 transition-colors duration-300 shadow-xl">
      <div>
        <div className={clsx(
          "p-4 border-b border-gray-200 dark:border-gray-700",
          isOpen ? "flex justify-between items-center" : "flex justify-center"
        )}>
          {isOpen && (
            <div className="flex items-center gap-2">
              <img src={Logo} alt="BCOT Logo" className="h-12 w-12 object-contain" />
              <span className="text-2xl font-bold text-indigo-600 dark:text-blue-400">BCOT</span>
            </div>
          )}

          <button
            onClick={onToggle}
            aria-label={isOpen ? "Tutup sidebar" : "Buka sidebar"}
            className={clsx(
              "text-indigo-600 dark:text-blue-400 hover:text-blue-600 focus:outline-none",
              !isOpen && "w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
          >
            <Menu size={20} />
          </button>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              aria-label={item.name}
              className={clsx(
                "flex items-center gap-3 p-2 rounded-lg text-sm font-medium mb-2",
                "hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-blue-900 dark:hover:text-white transition-colors",
                location.pathname === item.path
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-300",
                !isOpen && "justify-center"
              )}
            >
              {item.icon}
              {isOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>
      </div>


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
          <LogOut className="w-5 h-5" />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
