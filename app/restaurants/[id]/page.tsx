"use client";

import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useParams } from "next/navigation";
import Link from "next/link";

type Restaurant = {
  name: string;
  location: string;
  managerName: string;
  phone: string;
  observations: string;
  interestLevel: string;
  visitDate: string;
};

export default function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurant = async () => {
      const docRef = doc(db, "restaurants", id as string);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setRestaurant(docSnap.data() as Restaurant);
      }
      setLoading(false);
    };
    fetchRestaurant();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </main>
    );
  }

  if (!restaurant) {
    return (
      <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center">
        <p className="text-gray-400">Restaurant not found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-6">
      <div className="max-w-md mx-auto">
        <Link href="/restaurants" className="text-sm text-gray-500 hover:text-black transition mb-6 inline-block">
          Back to Restaurants
        </Link>
        <div className="bg-white rounded-3xl shadow-xl p-6 space-y-4">
          <h1 className="text-3xl font-bold text-black">{restaurant.name}</h1>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Location</p>
            <p className="text-black font-medium">{restaurant.location}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Manager</p>
            <p className="text-black font-medium">{restaurant.managerName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Phone</p>
            <p className="text-black font-medium">{restaurant.phone}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Visit Date</p>
            <p className="text-black font-medium">{restaurant.visitDate}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Interest Level</p>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{restaurant.interestLevel} Interest</span>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide">Observations</p>
            <p className="text-black font-medium">{restaurant.observations}</p>
          </div>
        </div>
      </div>
    </main>
  );
}