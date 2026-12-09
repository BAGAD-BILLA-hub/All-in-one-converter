import { Repeat2, Moon } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <a href="/" className="flex items-center gap-2">
          <Repeat2 size={30} className="text-blue-600" />
          <span className="text-xl font-bold text-slate-900">
            AIO<span className="text-blue-600">Converter</span>
          </span>
        </a>

        <div className="flex items-center gap-6">
          <a href="/" className="text-gray-600 hover:text-blue-600">
            Home
          </a>

          <a href="#tools" className="text-gray-600 hover:text-blue-600">
            All Tools
          </a>

          <a href="#about" className="text-gray-600 hover:text-blue-600">
            About
          </a>

          <button className="p-2 rounded-lg hover:bg-gray-100">
            <Moon size={20} />
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;