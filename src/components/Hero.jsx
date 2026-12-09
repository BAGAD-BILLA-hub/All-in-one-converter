import { Search, ShieldCheck, Zap } from "lucide-react";

function Hero({ search, setSearch }) {
  return (
    <section className="px-5 py-20 text-center bg-gradient-to-b from-blue-50 to-slate-50">

      <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
        <Zap size={16} />
        Free, Fast & Secure
      </div>

      <h1 className="mt-6 text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
        Convert Anything.
        <span className="block text-blue-600 mt-2">
          All in One Place.
        </span>
      </h1>

      <p className="mt-5 text-slate-500 text-lg max-w-2xl mx-auto">
        Convert, compress and manage your images, PDFs
        and documents with easy-to-use online tools.
      </p>

      <div className="max-w-xl mx-auto mt-8 relative">
        <Search
          size={22}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="search"
          aria-label="Search conversion tools"
          placeholder="Search for a conversion tool..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-xl py-4 pl-12 pr-4 shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex justify-center items-center gap-2 mt-6 text-sm text-slate-500">
        <ShieldCheck size={18} className="text-green-600" />
        Private, browser-based conversion.
      </div>

    </section>
  );
}

export default Hero;