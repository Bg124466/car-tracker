import { NavLink } from "react-router-dom"
import { Home, Car, Map, User } from "lucide-react"

export default function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "flex items-center gap-2 text-blue-500 font-semibold"
      : "flex items-center gap-2 text-gray-300 hover:text-white"

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">

      {/* Logo */}
      <h1 className="text-xl font-bold">
        Vibran Car Tracking system
      </h1>

      {/* Links */}
      <div className="flex gap-6">

        <NavLink to="/" className={linkStyle}>
          <Home className="w-5 h-5" />
          Home
        </NavLink>

        <NavLink to="/vehicle" className={linkStyle}>
          <Car className="w-5 h-5" />
          Vehicle
        </NavLink>

        <NavLink to="/maps" className={linkStyle}>
          <Map className="w-5 h-5" />
          Maps
        </NavLink>

        <NavLink to="/profile" className={linkStyle}>
          <User className="w-5 h-5" />
          Profile
        </NavLink>

      </div>

    </nav>
  )
}