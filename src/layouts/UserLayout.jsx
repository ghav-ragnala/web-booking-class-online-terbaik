import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import UserSidebar from "../features/user/components/UserSidebar";
import UserHeader from "../features/user/components/UserHeader";
import clsx from "clsx";

const UserLayout = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true); 
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        navigate("/login");
      } else {
        setUser(data.user);
      }
    };
    getUser();
  }, [navigate]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleOverlayClick = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  if (!user) return null;

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#f7f9fc] dark:bg-[#2b2b2e] transition-colors duration-300">

      {isMobile ? (
        <>
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-black/50"
              onClick={handleOverlayClick}
            />
          )}
          <div
            className={clsx(
              "fixed top-0 left-0 z-40 h-full transition-transform duration-300 ease-in-out",
               "bg-white dark:bg-gray-900 shadow-md rounded-r-2xl w-64",
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}
          >
            <UserSidebar
              isOpen={sidebarOpen}
              onToggle={() => setSidebarOpen(false)}
            />
          </div>
        </>
      ) : (
        <div
          className={clsx(
            "fixed h-full z-40 transition-all duration-300 ease-in-out",
            "bg-white dark:bg-gray-900 shadow-md rounded-b-2xl",
            sidebarOpen ? "w-64" : "w-20"
          )}
        >
          <UserSidebar
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />
        </div>
      )}

      <div
        className={clsx(
          "flex flex-col flex-1 transition-all duration-300",
          isMobile ? "ml-0" : sidebarOpen ? "ml-64" : "ml-20"
        )}
      >
        <UserHeader
          user={user}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <main className="flex-1 px-4 py-6 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
