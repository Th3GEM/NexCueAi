"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Session = {
  id: number;
  transcript: string;
  suggestion: string;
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

      <div className="max-w-6xl mx-auto">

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

        <div className="space-y-6">

          {sessions.map(
            (session) => (
              <div
                key={session.id}
                className="bg-slate-900 rounded-xl p-6"
              >

                <p className="text-sm text-slate-500 mb-4">
                  {new Date(
                    session.createdAt
                  ).toLocaleString()}
                </p>

                <h2 className="text-xl font-bold mb-2">
                  Transcript
                </h2>

                <p className="text-slate-300 mb-6">
                  {session.transcript}
                </p>

                <h2 className="text-xl font-bold mb-2">
                  AI Suggestion
                </h2>

                <p className="text-green-300">
                  {session.suggestion}
                </p>

              </div>
            )
          )}

        </div>

      </div>

    </main>
  );
}