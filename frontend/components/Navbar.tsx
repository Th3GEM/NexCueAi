import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-bold text-white"
        >
          NexCue AI
        </Link>

        <div className="hidden md:flex items-center gap-8">

          <a
            href="#features"
            className="text-slate-300 hover:text-white transition"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="text-slate-300 hover:text-white transition"
          >
            How It Works
          </a>

          <a
            href="#pricing"
            className="text-slate-300 hover:text-white transition"
          >
            Pricing
          </a>

          <a
            href="#compatibility"
            className="text-slate-300 hover:text-white transition"
          >
            Compatibility
          </a>

          <a
            href="#resources"
            className="text-slate-300 hover:text-white transition"
          >
            Resources
          </a>

        </div>

        <div className="flex gap-3">

          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-semibold transition"
          >
            Get Started
          </Link>

          <button className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-xl font-semibold transition hover:scale-105">
            ⬇ Download NexCue
          </button>

        </div>

      </div>
    </nav>
  );
}