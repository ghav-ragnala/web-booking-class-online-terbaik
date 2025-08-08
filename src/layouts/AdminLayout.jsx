import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../features/admin/components/Sidebar";
import AdminHeader from "../features/admin/components/Header";
import clsx from "clsx";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false); 
  const [isMobile, setIsMobile] = useState(false);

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

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#f7f9fc] dark:bg-[#2b2b2e] transition-colors duration-300">
      
      {isMobile ? (
        <>
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-black/50"
              onClick={handleOverlayClick}
              aria-hidden="true"
            />
          )}
          <div
            className={clsx(
              "fixed top-0 left-0 z-40 h-full transition-transform duration-300 ease-in-out",
              "bg-gradient-to-br from-[#707BD8] to-[#4CA3CE] dark:from-[#1f244e] dark:to-[#1f536c] shadow-md rounded-r-2xl w-64",
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}
          >
            <AdminSidebar isOpen={true} onToggle={() => setSidebarOpen(false)} />
          </div>
        </>
      ) : (
        <div
          className={clsx(
            "fixed h-full z-40 transition-all duration-300 ease-in-out",
            "bg-gradient-to-br from-[#707BD8] to-[#4CA3CE] dark:from-[#1f244e] dark:to-[#1f536c] shadow-md rounded-b-2xl",
            sidebarOpen ? "w-64" : "w-20"
          )}
        >
          <AdminSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        </div>
      )}

      <div
        className={clsx(
          "flex flex-col flex-1 overflow-hidden transition-all duration-300",
          isMobile ? "ml-0" : sidebarOpen ? "ml-64" : "ml-20"
        )}
      >

        <AdminHeader onToggleSidebar={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-auto px-4 pt-4 sm:px-6 md:px-8 transition-all duration-300 text-gray-800 dark:text-gray-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
