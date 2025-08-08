import React, { useState, useEffect } from "react";
import { Menu, Sun, Moon } from "lucide-react";

const UserHeader = ({ user, onToggleSidebar }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || (savedTheme === null && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <header className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 px-4 py-3 transition-colors">
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onToggleSidebar}
          className="sm:hidden p-2 rounded-full text-gray-800 dark:text-white bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} />
        </button>

        <h1 className="sm:block text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-200">
          👋 Halo,{" "}
          <span className="font-bold text-indigo-600 dark:text-blue-400">
            {user?.user_metadata?.username || user?.email || "User"}
          </span>
        </h1>

        <div className="flex items-center gap-4 ml-auto">
          <button
            onClick={toggleTheme}
            className="sm:hidden p-2 rounded-full text-white bg-blue-600 dark:bg-blue-800 hover:bg-blue-700 dark:hover:bg-blue-900 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          <button
            onClick={toggleTheme}
            className="hidden sm:flex items-center gap-2 p-2 rounded-lg text-white bg-blue-600 dark:bg-blue-800 hover:bg-blue-700 dark:hover:bg-blue-900 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            <span className="hidden md:inline-block">
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default UserHeader;
