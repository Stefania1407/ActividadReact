// src/components/Menu.tsx
import { useState } from "react";

export const Menu = ({ onSelectPage }: { onSelectPage: (page: string) => void }) => {
  const [active, setActive] = useState("home");          //useState se utiliza para manejar el estado del componente Menu, específicamente para rastrear qué página está actualmente activa.

  const handleClick = (page: string) => {
    setActive(page);
    onSelectPage(page);
  };

  return (
    <nav style={{ padding: "10px", background: "#f3e8ff" }}>
      <button
        onClick={() => handleClick("home")}
        style={{ marginRight: "10px", fontWeight: active === "home" ? "bold" : "normal" }}
      >
        Inicio
      </button>

      <button
        onClick={() => handleClick("about")}
        style={{ fontWeight: active === "about" ? "bold" : "normal" }}
      >
        Sobre mí
      </button>
    </nav>
  );
};
