"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      router.push("/restaurants");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-black mb-2">
          Login
        </h1>

        <p className="text-gray-500 mb-6">
          Sign in to access your restaurant research tracker.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black"
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white p-4 rounded-2xl font-semibold hover:opacity-90 transition"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}