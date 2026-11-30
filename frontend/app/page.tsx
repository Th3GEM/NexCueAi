import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Pricing from "../components/Pricing";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <Hero />

      {/* FEATURES */}

      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold mb-4">
            Features
          </h2>

          <p className="text-slate-400">
            Powerful tools designed to help you succeed in meetings,
            interviews and conversations.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">
              🎤 Live Transcription
            </h3>
            <p className="text-slate-400">
              Capture conversations in real time with accurate speech-to-text.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">
              🧠 AI Guidance
            </h3>
            <p className="text-slate-400">
              Receive intelligent suggestions during interviews and meetings.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl">
            <h3 className="text-xl font-bold mb-4">
              📋 Smart Summaries
            </h3>
            <p className="text-slate-400">
              Automatically generate summaries and key meeting outcomes.
            </p>
          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="bg-slate-900 py-24"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold mb-4">
              How It Works
            </h2>

            <p className="text-slate-400">
              Get started in minutes.
            </p>

          </div>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="text-center">
              <div className="text-5xl mb-4">1</div>
              <h3 className="font-bold">
                Start Session
              </h3>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">2</div>
              <h3 className="font-bold">
                Speak Naturally
              </h3>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">3</div>
              <h3 className="font-bold">
                AI Analyzes
              </h3>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">4</div>
              <h3 className="font-bold">
                Receive Guidance
              </h3>
            </div>

          </div>

        </div>

      </section>

      <Pricing />

      {/* COMPATIBILITY */}

      <section
        id="compatibility"
        className="max-w-7xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold mb-4">
            Compatibility
          </h2>

          <p className="text-slate-400">
            Works where you work.
          </p>

        </div>

        <div className="grid md:grid-cols-5 gap-6 text-center">

          <div className="bg-slate-900 p-6 rounded-xl">
            Zoom
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Microsoft Teams
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Google Meet
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Windows
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            Chrome
          </div>

        </div>

      </section>

      {/* RESOURCES */}

      <section
        id="resources"
        className="bg-slate-900 py-24"
      >

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold mb-4">
              Resources
            </h2>

            <p className="text-slate-400">
              Learn how to maximize your meetings and interviews.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-slate-950 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">
                Interview Success Guide
              </h3>

              <p className="text-slate-400">
                Learn how to prepare and succeed in modern interviews.
              </p>

            </div>

            <div className="bg-slate-950 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">
                Meeting Productivity
              </h3>

              <p className="text-slate-400">
                Improve outcomes and keep discussions on track.
              </p>

            </div>

            <div className="bg-slate-950 p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-4">
                AI Best Practices
              </h3>

              <p className="text-slate-400">
                Learn how AI can help improve communication.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-800 py-10 text-center text-slate-500">

        © 2026 NexCue AI. All rights reserved.

      </footer>

    </main>
  );
}