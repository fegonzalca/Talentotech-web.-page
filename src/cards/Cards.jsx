// src/cards/Cards.jsx
import React from "react";

export const Cards = ({ title, description, image }) => {
  return (
    <div className="bg-white bg-opacity-90 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
      <img
        src={image}
        alt={title}
        className="rounded-xl mb-4 w-full h-64 object-cover"
      />
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-gray-700">{description}</p>
    </div>
  );
};
