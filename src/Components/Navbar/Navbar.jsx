import { Links, NavLink } from "react-router-dom";
import logo from "../../assets/logo.png"; 

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col px-6 py-8">

      {/* Logo */}
      <div className="mb-12">
        <img src={logo} alt="Recipe Logo" className="w-56 mx-auto" />
      </div>

      {/* Menu */}
      <ul className="space-y-4">
        <li className="">
          <NavLink
            to="/meals"
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 rounded-xl font-semibold transition
              ${isActive
                ? "bg-orange-400 text-white shadow-md"
                : "text-gray-700 hover:bg-orange-100"}`
            }
          >
            🍽️ Meals
          </NavLink>
        </li>

        <li className="border border-gray-500 rounded-xl ">
          <a href="#"
            to="/meals"
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 rounded-xl font-semibold transition
              ${isActive
                ? "bg-orange-400 text-white shadow-md"
                : "text-gray-700 hover:bg-orange-100"}`
            }
          >
            <p className="p-3">🍽️ Ingredients</p>
          </a>
        </li>

        <li className="border border-gray-500 rounded-xl ">
          <a href="#" 
            to="/meals"
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-3 rounded-xl font-semibold transition
              ${isActive
                ? "bg-orange-400 text-white shadow-md"
                : "text-gray-700 hover:bg-orange-100"}`
            }
          >
             <p className="p-3">🍽️ Area</p>
          </a>
        </li>
      </ul>
    </aside>
  );
}
