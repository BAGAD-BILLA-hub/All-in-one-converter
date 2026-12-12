import { ArrowUpRight } from "lucide-react";

function ToolCard({ tool }) {
  const Icon = tool.icon;

  return (
    <article className="group relative bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-lg hover:-translate-y-1">

      <div className="flex items-start justify-between">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: `${tool.color}15`,
            color: tool.color,
          }}
        >
          <Icon size={25} />
        </div>

        {tool.path ? <ArrowUpRight
          size={20}
          className="text-slate-300 group-hover:text-blue-600 transition-colors"
        /> : <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Coming Soon</span>}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-900 dark:text-slate-100">
        {tool.path ? (
          <a href={tool.path} className="after:absolute after:inset-0 after:rounded-2xl">
            {tool.name}
          </a>
        ) : tool.name}
      </h3>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-300 leading-relaxed">
        {tool.description}
      </p>

    </article>
  );
}

export default ToolCard;
