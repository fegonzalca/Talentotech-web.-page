// src/content/Content.jsx
import { Cards } from "../cards/Cards";

export const Content = () => {
  const cardsData = [
    {
      title: "Wall·E",
      description: "Una historia de amor entre robots.",
      image: "https://upload.wikimedia.org/wikipedia/en/c/c2/WALL-Eposter.jpg",
    },
    {
      title: "Up",
      description: "Una aventura inolvidable en el cielo.",
      image: "https://upload.wikimedia.org/wikipedia/en/0/05/Up_%282009_film%29.jpg",
    },
    {
      title: "Toy Story",
      description: "Los juguetes cobran vida.",
      image: "https://upload.wikimedia.org/wikipedia/en/1/13/Toy_Story.jpg",
    },
  ];

  // Imagen de fondo de internet
  const backgroundImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80";

  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="relative z-10 px-8 py-16 flex flex-col items-center">
        <h1 className="text-5xl font-extrabold text-white text-center mb-8 drop-shadow-lg">
          Explora Nuestra Colección
        </h1>

        <input
          type="text"
          placeholder="Buscar..."
          className="w-full max-w-md px-5 py-3 mb-12 rounded-full shadow-md 
             focus:outline-none focus:ring-2 focus:ring-blue-500 
             text-gray-800 bg-white"
        />

        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {cardsData.map((card, index) => (
            <Cards
              key={index}
              title={card.title}
              description={card.description}
              image={card.image}
            />
          ))}
        </div>
      </div>
    </main>
  );
};
