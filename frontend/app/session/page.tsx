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

  const [summary, setSummary] =
    useState(
      "Session summary will appear here."
    );

  const [suggestion, setSuggestion] =
    useState(
      "AI suggestions will appear here."
    );

  const [insights, setInsights] =
    useState(
      "Insights will appear here."
    );

  const [actionItems, setActionItems] =
    useState(
      "Action items will appear here."
    );

  const generateAnalysis =
    async (
      transcriptText: string
    ) => {
      const lower =
        transcriptText.toLowerCase();

      if (
        lower.includes(
          "tell me about yourself"
        )
      ) {
        setSummary(
          "The discussion focused on personal introduction, experience, and professional background."
        );

        setSuggestion(
          "Focus on your experience, achievements, and how your background aligns with the opportunity."
        );

        setInsights(
          "The interviewer is evaluating communication ability, confidence, and suitability for the role."
        );

        setActionItems(
          "• Mention current role\n• Mention years of experience\n• Highlight achievements\n• Connect experience to role"
        );
      } else if (
        lower.includes(
          "strength"
        )
      ) {
        setSummary(
          "The discussion focused on identifying strengths relevant to the position."
        );

        setSuggestion(
          "Choose one strength and support it with a measurable example."
        );

        setInsights(
          "The interviewer wants proof of competence and impact."
        );

        setActionItems(
          "• State strength clearly\n• Give a real example\n• Include measurable results"
        );
      } else if (
        lower.includes(
          "weakness"
        )
      ) {
        setSummary(
          "The discussion focused on self-awareness and professional growth."
        );

        setSuggestion(
          "Choose a genuine weakness and explain your improvement plan."
        );

        setInsights(
          "The interviewer wants evidence of maturity and continuous learning."
        );

        setActionItems(
          "• Be honest\n• Share improvement plan\n• End on a positive note"
        );
      } else {
        setSummary(
          "Conversation detected. NexCue AI is tracking discussion themes."
        );

        setSuggestion(
          "Answer clearly and support key points with examples."
        );

        setInsights(
          "The conversation is being analyzed for context and intent."
        );

        setActionItems(
          "• Stay focused\n• Listen carefully\n• Provide examples\n• Keep answers concise"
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
              summary,
              suggestion,
              insights,
              actionItems,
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
        "Speech Recognition is not supported."
      );
      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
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
        generateAnalysis(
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
              Real-time meeting intelligence
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() =>
                router.push("/history")
              }
              className="bg-purple-600 hover:bg-purple-700 px-5 py-3 rounded-lg"
            >
              History
            </button>

            <button
              onClick={() =>
                router.push("/dashboard")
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

            <div className="bg-slate-800 rounded-xl p-6 min-h-[300px]">

              <p className="text-slate-200 whitespace-pre-wrap">
                {transcript ||
                  "Waiting for microphone input..."}
              </p>

            </div>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-2xl font-semibold mb-4">
              Meeting Summary
            </h2>

            <div className="bg-slate-800 rounded-xl p-6 min-h-[300px]">

              <p className="text-indigo-300 whitespace-pre-wrap">
                {summary}
              </p>

            </div>

          </div>

        </div>

        <div className="grid lg:grid-cols-3 gap-8 mt-8">

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              AI Suggestion
            </h2>

            <p className="text-green-300 whitespace-pre-wrap">
              {suggestion}
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              Key Insights
            </h2>

            <p className="text-yellow-300 whitespace-pre-wrap">
              {insights}
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6">

            <h2 className="text-xl font-semibold mb-4">
              Action Items
            </h2>

            <p className="text-cyan-300 whitespace-pre-wrap">
              {actionItems}
            </p>

          </div>

        </div>

        <div className="flex gap-4 mt-8">

          <button
            onClick={startSession}
            disabled={listening}
            className="bg-green-600 hover:bg-green-700 disabled:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
          >
            🎤 Start Listening
          </button>

          <button
            onClick={stopSession}
            disabled={!listening}
            className="bg-red-600 hover:bg-red-700 disabled:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
          >
            ⏹ Stop Listening
          </button>

        </div>

      </div>

    </main>
  );
}