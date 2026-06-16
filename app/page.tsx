"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";

export default function Home() {
  const [total, setTotal] = useState(0);
  const [highInterest, setHighInterest] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const snapshot = await getDocs(collection(db, "restaurants"));
      const data = snapshot.docs.map((doc) => doc.data());
      setTotal(data.length);
      setHighInterest(data.filter((r) => r.interestLevel === "High").length);
      setLoading(false);
    };
    fetchStats();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-purple-700">
          Restaurant Research Tracker
        </h1>
        <p className="text-gray-600 mt-2">
          Track restaurant visits, observations and follow-ups.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-500 text-sm">Restaurants Visited</h2>
          <p className="text-3xl font-bold mt-2">
            {loading ? "..." : total}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-500 text-sm">High Interest</h2>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {loading ? "..." : highInterest}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-500 text-sm">Medium & Low Interest</h2>
          <p className="text-3xl font-bold mt-2 text-orange-500">
            {loading ? "..." : total - highInterest}
          </p>
        </div>
      </div>
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">All Restaurants</h2>
          <Link href="/restaurants" className="text-sm text-purple-700 font-medium hover:underline">
            View all
          </Link>
        </div>
      </div>
      <Link
        href="/add-restaurant"
        className="fixed bottom-6 right-6 bg-purple-700 text-white px-5 py-3 rounded-full shadow-lg"
      >
        + Add Restaurant
      </Link>
    </main>
  );
}