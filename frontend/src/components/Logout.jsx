import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";

const Logout = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    const run = async () => {
      await logout();
      navigate("/login", { replace: true });
    };
    run();
  }, [logout, navigate]);

  return (
    <div className="min-h-screen grid place-items-center bg-slate-50">
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 text-slate-700 shadow-sm">
        Logging out...
      </div>
    </div>
  );
};

export default Logout;
