// src/pages/Home.jsx
import { CustomHeader } from "../header/CustomHeader";
import { CustomFooter } from "../footer/CustomFooter";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800">
      <CustomHeader />

      <main className="flex-grow flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl font-extrabold mb-4">
          Bienvenido a <span className="text-blue-500">Emovie</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mb-8">
          Explora nuestra biblioteca de películas y disfruta del mejor contenido.
        </p>
        <a
          href="/biblioteca"
          className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition"
        >
          Ir a la Biblioteca
        </a>
      </main>

      <CustomFooter />
    </div>
  );
};

export default Home;
