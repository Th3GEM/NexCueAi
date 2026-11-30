"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Session = {
  id: number;
  transcript: string;
  summary: string;
  suggestion: string;
  insights: string;
  actionItems: string;
  createdAt: string;
};

export default function HistoryPage() {
  const router = useRouter();

  const [sessions, setSessions] =
    useState<Session[]>([]);

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    const response =
      await fetch("/api/sessions");

    const data =
      await response.json();

    setSessions(data);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold">
            Session History
          </h1>

          <button
            onClick={() =>
              router.push("/dashboard")
            }
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Dashboard
          </button>

        </div>

        <div className="space-y-8">

          {sessions.map(
            (session) => (
              <div
                key={session.id}
                className="bg-slate-900 rounded-2xl p-6"
              >
                <p className="text-sm text-slate-500 mb-6">
                  {new Date(
                    session.createdAt
                  ).toLocaleString()}
                </p>

                <div className="mb-6">

                  <h2 className="text-xl font-bold mb-2">
                    Meeting Summary
                  </h2>

                  <p className="text-indigo-300">
                    {
                      session.summary
                    }
                  </p>

                </div>

                <div className="grid lg:grid-cols-2 gap-6">

                  <div>

                    <h2 className="text-xl font-bold mb-2">
                      Transcript
                    </h2>

                    <p className="text-slate-300 whitespace-pre-wrap">
                      {
                        session.transcript
                      }
                    </p>

                  </div>

                  <div>

                    <h2 className="text-xl font-bold mb-2">
                      AI Suggestion
                    </h2>

                    <p className="text-green-300 whitespace-pre-wrap">
                      {
                        session.suggestion
                      }
                    </p>

                  </div>

                  <div>

                    <h2 className="text-xl font-bold mb-2">
                      Key Insights
                    </h2>

                    <p className="text-yellow-300 whitespace-pre-wrap">
                      {
                        session.insights
                      }
                    </p>

                  </div>

                  <div>

                    <h2 className="text-xl font-bold mb-2">
                      Action Items
                    </h2>

                    <p className="text-cyan-300 whitespace-pre-wrap">
                      {
                        session.actionItems
                      }
                    </p>

                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </main>
  );
}