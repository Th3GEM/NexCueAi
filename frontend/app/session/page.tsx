"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

export default function SessionPage() {
  const router = useRouter();

  const recognitionRef = useRef<any>(null);

  const [listening, setListening] =
    useState(false);

  const [transcript, setTranscript] =
    useState("");

  const [suggestion, setSuggestion] =
    useState(
      "AI suggestions will appear here."
    );

  const generateSuggestion =
    async (
      transcriptText: string
    ) => {
      try {
        const response = await fetch(
          "/api/suggestions",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              transcript:
                transcriptText,
            }),
          }
        );

        const data =
          await response.json();

        setSuggestion(
          data.suggestion
        );
      } catch {
        setSuggestion(
          "Unable to generate suggestion."
        );
      }
    };

  const saveSession =
    async () => {
      if (
        !transcript.trim()
      )
        return;

      try {
        await fetch(
          "/api/sessions",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              transcript,
              suggestion,
            }),
          }
        );
      } catch (error) {
        console.error(error);
      }
    };

  const startSession = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Browser does not support speech recognition."
      );
      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.continuous =
      true;

    recognition.interimResults =
      true;

    recognition.lang = "en-US";

    recognition.onresult = (
      event: any
    ) => {
      let text = "";

      for (
        let i = 0;
        i < event.results.length;
        i++
      ) {
        text +=
          event.results[i][0]
            .transcript + " ";
      }

      setTranscript(text);

      if (
        text.length > 30
      ) {
        generateSuggestion(
          text
        );
      }
    };

    recognition.start();

    recognitionRef.current =
      recognition;

    setListening(true);
  };

  const stopSession =
    async () => {
      if (
        recognitionRef.current
      ) {
        recognitionRef.current.stop();
      }

      await saveSession();

      setListening(false);

      alert(
        "Session saved successfully!"
      );
    };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold">
              NexCue AI Live Assistant
            </h1>

            <p className="text-slate-400 mt-2">
              Real-time interview and meeting support
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() =>
                router.push(
                  "/history"
                )
              }
              className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg"
            >
              History
            </button>

            <button
              onClick={() =>
                router.push(
                  "/dashboard"
                )
              }
              className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
            >
              Dashboard
            </button>

          </div>

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-semibold mb-4">
              Meeting Transcript
            </h2>

            <div className="bg-slate-800 rounded-xl p-6 min-h-[500px]">

              <p className="text-slate-200 text-lg whitespace-pre-wrap">
                {transcript ||
                  "Waiting for microphone input..."}
              </p>

            </div>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-semibold mb-4">
              NexCue AI Suggestion
            </h2>

            <div className="bg-slate-800 rounded-xl p-6 min-h-[500px]">

              <p className="text-green-300 text-lg whitespace-pre-wrap">
                {suggestion}
              </p>

            </div>

          </div>

        </div>

        <div className="flex gap-4 mt-8">

          <button
            onClick={
              startSession
            }
            disabled={
              listening
            }
            className="bg-green-600 hover:bg-green-700 disabled:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
          >
            🎤 Start Listening
          </button>

          <button
            onClick={
              stopSession
            }
            disabled={
              !listening
            }
            className="bg-red-600 hover:bg-red-700 disabled:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
          >
            ⏹ Stop Listening
          </button>

        </div>

      </div>

    </main>
  );
}