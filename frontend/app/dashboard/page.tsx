"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

type User = {
  id?: number;
  fullName?: string;
  email: string;
};

export default function DashboardPage() {
  const router = useRouter();

  const { data: session, status } =
    useSession();

  const [user, setUser] =
    useState<User | null>(null);

  useEffect(() => {
    const localToken =
      localStorage.getItem("token");

    const localUser =
      localStorage.getItem("user");

    if (localToken && localUser) {
      setUser(
        JSON.parse(localUser)
      );
      return;
    }

    if (
      status === "authenticated" &&
      session?.user
    ) {
      setUser({
        email:
          session.user.email || "",
        fullName:
          session.user.name || "",
      });
      return;
    }

    if (
      status === "unauthenticated" &&
      !localToken
    ) {
      router.push("/login");
    }
  }, [
    router,
    session,
    status,
  ]);

  const handleLogout = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    sessionStorage.clear();

    await signOut({
      callbackUrl: "/login",
    });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-10">

          <div>
            <h1 className="text-4xl font-bold">
              NexCue AI
            </h1>

            <p className="text-slate-400 mt-2">
              Welcome back,
              {" "}
              {user?.fullName || "User"} 👋
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() =>
                router.push("/profile")
              }
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
            >
              Profile
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
            >
              Logout
            </button>

          </div>

        </div>

        <div className="bg-slate-900 rounded-2xl p-8 mb-8">

          <h2 className="text-3xl font-bold mb-3">
            Start AI Session
          </h2>

          <p className="text-slate-400 mb-6">
            Launch a live interview,
            meeting, coaching, or sales
            assistance session.
          </p>

          <button
            onClick={() =>
              router.push("/session")
            }
            className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl text-lg font-bold"
          >
            🎤 Start Live Session
          </button>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl">

            <h3 className="text-lg font-semibold mb-2">
              AI Credits
            </h3>

            <p className="text-3xl font-bold">
              100
            </p>

          </div>

          <div className="bg-slate-900 p-6 rounded-xl">

            <h3 className="text-lg font-semibold mb-2">
              Sessions
            </h3>

            <p className="text-3xl font-bold">
              0
            </p>

          </div>

          <div className="bg-slate-900 p-6 rounded-xl">

            <h3 className="text-lg font-semibold mb-2">
              Account
            </h3>

            <p className="text-3xl font-bold">
              Free
            </p>

          </div>

        </div>

      </div>

    </main>
  );
}