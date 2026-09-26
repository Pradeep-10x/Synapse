import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-black/[0.07] bg-[#f6f4ef]/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="" className="w-7 h-7" />
          <span className="font-display text-neutral-900 text-xl font-bold tracking-[-0.02em]">
            Synapse
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a
            href="#features"
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            Features
          </a>
          <a
            href="https://github.com/Pradeep-10x/Synapse"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            GitHub
          </a>
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            to="/login"
            className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="text-sm font-semibold text-white bg-neutral-900 hover:bg-neutral-700 px-4 py-2 rounded-full transition-colors"
          >
            Sign up
          </Link>
        </div>
      </div>
    </header>
  );
}
