import React, { useState } from "react";
import { CURRENT_USER, PROFILE_IMAGES } from "../mockData";

export const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"Grid" | "Tagged">("Grid");

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-background-light">
      {/* Top Nav */}
      <header className="flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">
            pets
          </span>
          <h2 className="text-lg font-bold text-text-main">
            {CURRENT_USER.username}
          </h2>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      {/* Profile Info */}
      <div className="flex flex-col items-center px-4 pt-2">
        <div className="relative">
          <div className="h-32 w-32 rounded-full border-4 border-white shadow-md overflow-hidden">
            <img
              src={CURRENT_USER.avatar}
              alt="Avatar"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-4 text-center">
          <h1 className="text-2xl font-bold text-text-main">
            @{CURRENT_USER.username}
          </h1>
          <p className="mt-2 max-w-xs text-center text-text-main/80 text-sm leading-relaxed mx-auto">
            {CURRENT_USER.bio}
          </p>
        </div>

        {/* Stats */}
        <div className="mt-6 flex w-full justify-center gap-4">
          {[
            { label: "Posts", value: CURRENT_USER.stats?.posts },
            { label: "Followers", value: CURRENT_USER.stats?.followers },
            { label: "Following", value: CURRENT_USER.stats?.following },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-[90px] flex-col items-center justify-center rounded-2xl bg-white p-3 shadow-sm"
            >
              <span className="text-xl font-bold text-text-main">
                {stat.value}
              </span>
              <span className="text-xs text-text-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex w-full gap-3 px-2">
          <button className="h-12 flex-1 rounded-full bg-primary text-white font-bold shadow-md shadow-primary/20 transition-transform active:scale-95">
            Edit Profile
          </button>
          <button className="h-12 flex-1 rounded-full bg-[#EAE0D5] text-text-main font-bold transition-transform active:scale-95">
            Share Profile
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-0 z-10 mt-6 bg-background-light">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab("Grid")}
            className={`flex flex-1 items-center justify-center gap-2 border-b-2 pb-3 pt-3 transition-colors ${
              activeTab === "Grid"
                ? "border-primary text-primary"
                : "border-transparent text-text-muted"
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                activeTab === "Grid" ? "fill" : ""
              }`}
            >
              grid_view
            </span>
            <span className="text-sm font-bold">Grid</span>
          </button>
          <button
            onClick={() => setActiveTab("Tagged")}
            className={`flex flex-1 items-center justify-center gap-2 border-b-2 pb-3 pt-3 transition-colors ${
              activeTab === "Tagged"
                ? "border-primary text-primary"
                : "border-transparent text-text-muted"
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                activeTab === "Tagged" ? "fill" : ""
              }`}
            >
              bookmark
            </span>
            <span className="text-sm font-bold">Tagged</span>
          </button>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-3 gap-1 p-1">
        {PROFILE_IMAGES.map((img, idx) => (
          <div key={idx} className="aspect-square bg-gray-200 overflow-hidden rounded-lg">
            <img
              src={img}
              alt={`Post ${idx}`}
              className="h-full w-full object-cover transition-opacity hover:opacity-90"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
