import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export const CustomHeader = () => {
  return (
    <header className="flex items-center justify-between bg-black shadow-md px-8 py-3 z-10">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="Logo del sitio"
          className="h-20 w-auto scale-200"
          style={{ transformOrigin: "left center" }}
        />
      </div>

      {/* Navegación */}
      <nav className="space-x-6 text-lg font-medium text-white">
        <Link to="/home" className="hover:text-blue-400 transition">
          Home
        </Link>
        <Link to="/biblioteca" className="hover:text-blue-400 transition">
          Biblioteca
        </Link>
        <Link to="/contacto" className="hover:text-blue-400 transition">
          Contacto
        </Link>
      </nav>
    </header>
  );
};
