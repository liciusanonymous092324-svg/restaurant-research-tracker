"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";

type Restaurant = {
  id: string;
  name: string;
  location: string;
  managerName: string;
  phone: string;
  observations: string;
  interestLevel: string;
  visitDate: string;
};

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      const q = query(
        collection(db, "restaurants"),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Restaurant[];
      setRestaurants(data);
      setLoading(false);
    };
    fetchRestaurants();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-6">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="text-sm text-gray-500 hover:text-black transition">
            Back to Dashboard
          </Link>
          <Link
            href="/add-restaurant"
            className="bg-black text-white px-4 py-2 rounded-2xl text-sm font-medium hover:opacity-90 transition"
          >
            + Add
          </Link>
        </div>
        <h1 className="text-3xl font-bold text-black mb-6">Restaurants</h1>

        {loading && (
          <p className="text-gray-400 text-center mt-10">Loading...</p>
        )}

        {!loading && restaurants.length === 0 && (
          <p className="text-gray-400 text-center mt-10">
            No restaurants saved yet.
          </p>
        )}

        <div className="space-y-4">
          {restaurants.map((r) => (
            <Link key={r.id} href={`/restaurants/${r.id}`}>
              <div className="bg-white rounded-2xl shadow p-5 hover:shadow-md transition cursor-pointer">
                <h2 className="text-lg font-bold text-black">{r.name}</h2>
                <p className="text-gray-500 text-sm mt-1">{r.location}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    {r.interestLevel} Interest
                  </span>
                  <span className="text-xs text-gray-400">{r.visitDate}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}