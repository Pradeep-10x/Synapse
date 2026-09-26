export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <span className="text-sm text-neutral-500">
          © {new Date().getFullYear()} Synapse
        </span>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Pradeep-10x/Synapse"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href="#hero"
            className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
