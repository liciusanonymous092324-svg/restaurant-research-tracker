"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function AddRestaurant() {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [managerName, setManagerName] = useState("");
  const [phone, setPhone] = useState("");
  const [observations, setObservations] = useState("");
  const [interestLevel, setInterestLevel] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, "restaurants"), {
      name,
      location,
      managerName,
      phone,
      observations,
      interestLevel,
      visitDate,
      createdAt: new Date(),
    });
    setName("");
    setLocation("");
    setManagerName("");
    setPhone("");
    setObservations("");
    setInterestLevel("");
    setVisitDate("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-black mb-2">Add Restaurant</h1>
        <p className="text-gray-500 mb-6">Record restaurant visits and observations.</p>
        {success && (
          <div className="mb-4 p-4 bg-green-100 text-green-700 rounded-2xl text-sm font-medium">
            Restaurant saved successfully!
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Restaurant Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black" />
          <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black" />
          <input type="text" placeholder="Manager Name" value={managerName} onChange={(e) => setManagerName(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black" />
          <input type="text" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-black" />
          <textarea placeholder="Observations" value={observations} onChange={(e) => setObservations(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 h-32 text-black placeholder-gray-400 focus:outline-none focus:border-black" />
          <select value={interestLevel} onChange={(e) => setInterestLevel(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black focus:outline-none focus:border-black">
            <option value="">Select Interest Level</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <input type="date" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} className="w-full p-4 rounded-2xl bg-[#fafafa] border border-gray-200 text-black focus:outline-none focus:border-black" />
          <button type="submit" className="w-full bg-black text-white p-4 rounded-2xl font-semibold hover:opacity-90 transition">
            Save Restaurant
          </button>
        </form>
      </div>
    </main>
  );
}