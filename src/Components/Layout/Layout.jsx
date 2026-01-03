import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">

      <div className="flex flex-1">
        <Navbar />

        <main className="flex-1 bg-[#fdfaf6] p-8">
          <Outlet />
        </main>
      </div>

      <Footer />
    </div>
  );
}
