import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <div className="text-center">

        <div className="inline-flex bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full mb-6">
          AI Meeting Intelligence
        </div>

        <h1 className="text-6xl md:text-7xl font-bold mb-8">
          The AI Copilot
          <br />
          For Meetings,
          <br />
          Interviews & Conversations
        </h1>

        <p className="max-w-3xl mx-auto text-xl text-slate-400 mb-12">
          Real-time transcription,
          AI guidance,
          meeting summaries,
          actionable insights,
          and conversation intelligence.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <Link
            href="/register"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-lg font-semibold"
          >
            Get Started Free
          </Link>

          <button className="bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl text-lg font-semibold">
            Download NexCue
          </button>

        </div>

      </div>

    </section>
  );
}
