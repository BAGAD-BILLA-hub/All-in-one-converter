import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ToolsSection from "./components/ToolsSection.jsx";

function App() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <Hero search={search} setSearch={setSearch} />

      <ToolsSection search={search} />
    </div>
  );
}

export default App;