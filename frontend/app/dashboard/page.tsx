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
      status === "unauthenticated"
    ) {
      router.push("/login");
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
    }
  }, [router, session, status]);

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

      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-4xl font-bold">
            Dashboard
          </h1>

          <p className="text-slate-400 mt-2">
            Welcome back,
            {" "}
            {user?.fullName || "User"} 👋
          </p>

          <p className="text-slate-500">
            {user?.email}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">
            Total Credits
          </h2>

          <p className="text-3xl font-bold">
            100
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">
            Resumes Analyzed
          </h2>

          <p className="text-3xl font-bold">
            0
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-2">
            Account Type
          </h2>

          <p className="text-3xl font-bold">
            Free
          </p>
        </div>

      </div>

    </main>
  );
}