"use client";

import { useState } from "react";

const Creators = () => {
  const [search, setSearch] = useState("");

  const creators = [
    {
      id: 1,
      name: "Ali Designer",
      role: "Poster Expert",
      category: "Design",
      followers: 1200,
      designs: 85,
      rating: 4.8,
      color: "bg-blue-600",
    },
    {
      id: 2,
      name: "Sara Arts",
      role: "UI/UX Creator",
      category: "UI Design",
      followers: 980,
      designs: 64,
      rating: 4.6,
      color: "bg-purple-600",
    },
    {
      id: 3,
      name: "Hassan Studio",
      role: "Brand Designer",
      category: "Branding",
      followers: 2100,
      designs: 140,
      rating: 4.9,
      color: "bg-green-600",
    },
    {
      id: 4,
      name: "Zain Posters",
      role: "Creative Artist",
      category: "Art",
      followers: 760,
      designs: 52,
      rating: 4.5,
      color: "bg-orange-500",
    },
  ];

  // 🔍 SEARCH FILTER
  const filtered = creators.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 lg:px-16 py-10">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            Creators Hub
          </h1>
          <p className="text-gray-600 mt-2">
            Meet top designers creating viral campaigns & posters.
          </p>
        </div>

        <button className="bg-black text-white px-6 py-3 rounded-full font-semibold">
          + Become a Creator
        </button>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="mt-8">
        <input
          type="text"
          placeholder="Search creators..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full lg:w-1/2 px-5 py-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* ================= FILTER TAGS ================= */}
      <div className="flex gap-3 mt-6 flex-wrap">
        {["All", "Design", "UI Design", "Branding", "Art"].map((cat, i) => (
          <button
            key={i}
            className="px-4 py-2 bg-white border rounded-full text-sm hover:bg-black hover:text-white transition"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ================= CREATOR GRID ================= */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((creator) => (
          <div
            key={creator.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-[1.02] transition"
          >
            {/* HEADER BANNER */}
            <div className={`h-28 ${creator.color} flex items-end p-4`}>
              <div className="text-white font-bold text-lg">{creator.name}</div>
            </div>

            {/* BODY */}
            <div className="p-5">
              <p className="text-gray-600 font-medium">{creator.role}</p>

              <p className="text-sm text-gray-500 mt-1">
                Category: {creator.category}
              </p>

              {/* STATS */}
              <div className="flex justify-between mt-4 text-sm text-gray-600">
                <span>👥 {creator.followers}</span>
                <span>🖼 {creator.designs}</span>
                <span>⭐ {creator.rating}</span>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 mt-5">
                <button className="flex-1 bg-black text-white py-2 rounded-xl text-sm font-semibold">
                  Follow
                </button>

                <button className="flex-1 border py-2 rounded-xl text-sm">
                  View Profile
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Creators;
