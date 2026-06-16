import Link from "next/link";

export default function Home() {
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
          <p className="text-3xl font-bold mt-2">12</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-500 text-sm">Interested Restaurants</h2>
          <p className="text-3xl font-bold mt-2 text-green-600">5</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-5">
          <h2 className="text-gray-500 text-sm">Follow-Ups Pending</h2>
          <p className="text-3xl font-bold mt-2 text-orange-500">3</p>
        </div>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Recent Visits</h2>
        <div className="bg-white rounded-2xl shadow p-4 mb-3">
          <h3 className="font-semibold">PotBelly Shack</h3>
          <p className="text-sm text-gray-500">East Legon • High Interest</p>
        </div>
        <div className="bg-white rounded-2xl shadow p-4 mb-3">
          <h3 className="font-semibold">Kukun</h3>
          <p className="text-sm text-gray-500">Osu • Medium Interest</p>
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