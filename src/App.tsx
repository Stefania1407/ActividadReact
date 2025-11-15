// src/App.tsx
import { useState } from "react";
import { Header } from "./components/Header";
import { Menu } from "./components/Menu";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { About } from "./pages/About";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Header />
      <Menu onSelectPage={setPage} />

      <main style={{ padding: "20px" }}>
        {page === "home" && <Home />}
        {page === "about" && <About />}
      </main>

      <Footer />
    </>
  );
}

export default App;
