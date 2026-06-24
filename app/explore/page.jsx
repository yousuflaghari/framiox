"use client";
import React, { useState } from "react";

const Explore = () => {
  const [search, setSearch] = useState("");

  const campaigns = [
    {
      id: 1,
      title: "Tech Summit 2026",
      category: "Technology",
      users: 1200,
      color: "bg-blue-600",
    },
    {
      id: 2,
      title: "Design Shift",
      category: "Design",
      users: 980,
      color: "bg-purple-600",
    },
    {
      id: 3,
      title: "Startup Expo",
      category: "Business",
      users: 1500,
      color: "bg-green-600",
    },
    {
      id: 4,
      title: "Music Festival",
      category: "Entertainment",
      users: 2200,
      color: "bg-pink-600",
    },
    {
      id: 5,
      title: "AI Future Camp",
      category: "AI",
      users: 3100,
      color: "bg-black",
    },
    {
      id: 6,
      title: "Creative Poster Jam",
      category: "Art",
      users: 760,
      color: "bg-orange-500",
    },
  ];

  const filtered = campaigns.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 lg:px-16 py-10">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            Explore Campaigns
          </h1>
          <p className="text-gray-600 mt-2">
            Discover trending campaigns and create your own visual movement.
          </p>
        </div>

        <button className="bg-black text-white px-6 py-3 rounded-full font-semibold">
          + Create Campaign
        </button>
      </div>

      {/* ================= SEARCH BAR ================= */}
      <div className="mt-8">
        <input
          type="text"
          placeholder="Search campaigns..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full lg:w-1/2 px-5 py-3 border rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      {/* ================= FILTER TABS ================= */}
      <div className="flex gap-3 mt-6 flex-wrap">
        {["All", "Technology", "Design", "Business", "AI", "Art"].map(
          (cat, i) => (
            <button
              key={i}
              className="px-4 py-2 bg-white border rounded-full text-sm hover:bg-black hover:text-white transition"
            >
              {cat}
            </button>
          ),
        )}
      </div>

      {/* ================= GRID ================= */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-[1.02] transition"
          >
            {/* CARD HEADER */}
            <div className={`h-32 ${item.color} flex items-end p-4`}>
              <h2 className="text-white text-xl font-bold">{item.title}</h2>
            </div>

            {/* CARD BODY */}
            <div className="p-5">
              <p className="text-gray-600">
                Category: <span className="font-semibold">{item.category}</span>
              </p>

              <p className="text-gray-600 mt-1">
                👥 {item.users.toLocaleString()} participants
              </p>

              <button className="mt-4 w-full bg-black text-white py-2 rounded-xl font-semibold">
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
