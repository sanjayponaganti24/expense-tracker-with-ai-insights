import Header from "./Header";
import Footer from "./Footer";
import { Outlet, useLocation } from "react-router";

const RootLayout = () => {
  const { pathname } = useLocation();
  const showHeaderFooter = !pathname.startsWith("/dashboard");

  if (!showHeaderFooter) return <Outlet />;

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default RootLayout;
