"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  fullName?: string;
  email?: string;
};

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] =
    useState<User | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      setUser(
        JSON.parse(storedUser)
      );
      setLoading(false);
      return;
    }

    setLoading(false);
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <h1 className="text-2xl">
          Loading Profile...
        </h1>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">

          <h1 className="text-3xl font-bold mb-4">
            Not Logged In
          </h1>

          <button
            onClick={() =>
              router.push("/login")
            }
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
          >
            Go To Login
          </button>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">

      <div className="max-w-4xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-bold">
            My Profile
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

        <div className="bg-slate-900 rounded-2xl p-8">

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">
              Full Name
            </h2>

            <p className="text-slate-300">
              {user.fullName}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">
              Email Address
            </h2>

            <p className="text-slate-300">
              {user.email}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2">
              Account Type
            </h2>

            <p className="text-green-400">
              Free Plan
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-slate-800 p-6 rounded-xl">
              <h3 className="font-semibold mb-2">
                Credits
              </h3>

              <p className="text-3xl font-bold">
                100
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl">
              <h3 className="font-semibold mb-2">
                Resumes
              </h3>

              <p className="text-3xl font-bold">
                0
              </p>
            </div>

            <div className="bg-slate-800 p-6 rounded-xl">
              <h3 className="font-semibold mb-2">
                Feedback Reports
              </h3>

              <p className="text-3xl font-bold">
                0
              </p>
            </div>

          </div>

        </div>

      </div>

    </main>
  );
}