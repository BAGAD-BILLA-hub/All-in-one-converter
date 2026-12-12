import { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ToolsSection from "./components/ToolsSection";
import ToolPage from "./components/ToolPage";
import { tools } from "./data/tools";

function Home() {
  const [search, setSearch] = useState("");
  return (
    <main>
      <Hero search={search} setSearch={setSearch} />
      <ToolsSection search={search} />
      <section id="about" className="mx-auto max-w-3xl px-5 py-12 text-center">
        <h2 className="text-2xl font-bold">About AIO Converter</h2>
        <p className="mt-3">Convert, resize and compress images for free in your browser. Your images stay on your device. PDF and document tools are coming soon.</p>
      </section>
    </main>
  );
}

export default function App() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("aio-theme", dark ? "dark" : "light");
    } catch { /* Theme remains available without storage. */ }
  }

  const { pathname } = useLocation();
  const tool = tools.find(item => item.path && (pathname === item.path || pathname === "/tools/" + item.slug));
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar onToggleTheme={toggleTheme} />
      {pathname === "/" ? <Home /> : tool ? <ToolPage tool={tool} /> : (
        <main className="mx-auto max-w-2xl px-5 py-12">
          <h1 className="text-3xl font-bold">404 — Page not found</h1>
          <a className="mt-5 inline-block underline" href="/#tools">Browse tools</a>
        </main>
      )}
    </div>
  );
}
