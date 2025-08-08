import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient";

const PrivateRoute = ({ children, allowedRole }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const checkSession = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (session?.user) {
      setIsLoggedIn(true);

      const { data: user, error } = await supabase
        .from("users")
        .select("role")
        .eq("id", session.user.id)
        .single();

      if (!error && user) {
        setUserRole(user.role);
      } else {
        console.error("Gagal mengambil role user:", error?.message);
      }
    } else {
      setIsLoggedIn(false);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      checkSession();
    });

    return () => {
      listener?.subscription?.unsubscribe();
    };
  }, []);

  if (isLoading) return <p className="text-center mt-20">Loading...</p>;

  if (!isLoggedIn) return <Navigate to="/login" replace />;

  if (userRole !== allowedRole) return <Navigate to="/" replace />;

  return children;
};

export default PrivateRoute;
