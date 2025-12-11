import { FaTwitter, FaYoutube, FaFacebook, FaInstagram } from "react-icons/fa";
export const CustomFooter = () => {
  const today = new Date().toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  return (
    <footer className="bg-white shadow-inner mt-12 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="text-center sm:text-left">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Contacto</h3>
          <p className="text-gray-600">Teléfono: +57 300 123 4567</p>
          <p className="text-gray-500 text-sm mt-1">{today}</p>
        </div>

        <div className="flex space-x-6 text-2xl text-gray-600">
          <a href="#" className="hover:text-blue-500 transition">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-red-500 transition">
            <FaYoutube />
          </a>
          <a href="#" className="hover:text-blue-700 transition">
            <FaFacebook />
          </a>
          <a href="#" className="hover:text-pink-500 transition">
            <FaInstagram />
          </a>
        </div>
      </div>

      <div className="text-center text-sm text-gray-500 mt-6">
        © {new Date().getFullYear()} Emovie. Todos los derechos reservados.
      </div>
    </footer>
  );
};
