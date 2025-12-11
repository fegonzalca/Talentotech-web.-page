// src/pages/Biblioteca.jsx
import { CustomHeader } from "../header/CustomHeader";
import { CustomFooter } from "../footer/CustomFooter";
import { Content } from "../content/Content";

const Biblioteca = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <CustomHeader />
      <main className="flex-grow">
        <Content />
      </main>
      <CustomFooter />
    </div>
  );
};

export default Biblioteca;
