import { NavLink } from "react-router";
import { useAuthStore } from "../store/authStore";

const Header = () => {
  const token = useAuthStore((s) => s.token);
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wide">Expense Tracker</h1>
        <ul className="flex gap-6 text-sm font-medium">
          {token ? (
            <>
              <li>
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg transition ${
                      isActive ? "bg-blue-500 text-white" : "hover:bg-gray-700"
                    }`
                  }
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/logout"
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg transition ${
                      isActive ? "bg-blue-500 text-white" : "hover:bg-gray-700"
                    }`
                  }
                >
                  Logout
                </NavLink>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink
                  to="/register"
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg transition ${
                      isActive ? "bg-blue-500 text-white" : "hover:bg-gray-700"
                    }`
                  }
                >
                  Register
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg transition ${
                      isActive ? "bg-blue-500 text-white" : "hover:bg-gray-700"
                    }`
                  }
                >
                  Login
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
