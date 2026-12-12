import { Repeat2, Moon, Sun } from "lucide-react";

function Navbar({ onToggleTheme }) {
  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-slate-900 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 min-h-16 flex-wrap flex items-center justify-between">

        <a href="/" className="flex items-center gap-2">
          <Repeat2 size={30} className="text-blue-600" />
          <span className="text-base sm:text-xl font-bold text-slate-900 dark:text-slate-100">
            AIO<span className="text-blue-600">Converter</span>
          </span>
        </a>

        <div className="flex items-center gap-2 text-sm sm:text-base sm:gap-6">
          <a href="/" className="hidden sm:block text-gray-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-300">
            Home
          </a>

          <a href="/#tools" className="text-gray-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-300">
            All Tools
          </a>

          <a href="/#about" className="text-gray-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-300">
            About
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg hover:bg-gray-100 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Sun size={20} className="hidden dark:block" /><Moon size={20} className="dark:hidden" />
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
