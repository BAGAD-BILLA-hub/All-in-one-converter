import { useState } from "react";
import { tools } from "../data/tools.js";
import ToolCard from "./ToolCard.jsx";

const categories = ["All Tools", ...new Set(tools.map(tool => tool.category))];

function ToolsSection({ search }) {
  const [category, setCategory] = useState("All Tools");

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      category === "All Tools" || tool.category === category;

    const query = search.trim().toLowerCase();

    const matchesSearch =
      tool.name.toLowerCase().includes(query) ||
      tool.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="tools" className="max-w-7xl mx-auto px-5 py-12">

      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-6 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
              category === item
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-blue-50 dark:bg-slate-900 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
          {category === "All Tools" ? "All Conversion Tools" : `${category} Tools`}
        </h2>

        <span className="text-sm text-slate-500 dark:text-slate-300">
          {filteredTools.length} tools
        </span>
      </div>

      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-slate-500 dark:text-slate-300">
          No tools found. Try searching for something else.
        </div>
      )}

    </section>
  );
}

export default ToolsSection;
