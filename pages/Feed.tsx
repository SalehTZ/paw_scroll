import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CURRENT_USER, MOCK_POSTS } from "../mockData";

export const Feed: React.FC = () => {
  const [filter, setFilter] = useState<"Cats" | "Dogs">("Dogs");

  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-background-light/95 backdrop-blur-sm px-5 py-3">
        <div className="flex items-center gap-2">
          <div className="text-primary h-8 w-8 flex items-center justify-center bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined">pets</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-text-main">
            PawScroll
          </h1>
        </div>
        <Link to="/profile" className="h-10 w-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img src={CURRENT_USER.avatar} alt="Profile" className="h-full w-full object-cover" />
        </Link>
      </header>

      {/* Segmented Control */}
      <div className="px-5 py-2">
        <div className="flex h-12 w-full items-center rounded-full bg-white p-1 shadow-sm">
          <button
            onClick={() => setFilter("Cats")}
            className={`flex h-full flex-1 items-center justify-center rounded-full text-sm font-bold transition-all ${
              filter === "Cats"
                ? "bg-primary text-white shadow-md"
                : "text-text-muted hover:bg-gray-50"
            }`}
          >
            Cats
          </button>
          <button
            onClick={() => setFilter("Dogs")}
            className={`flex h-full flex-1 items-center justify-center rounded-full text-sm font-bold transition-all ${
              filter === "Dogs"
                ? "bg-primary text-white shadow-md"
                : "text-text-muted hover:bg-gray-50"
            }`}
          >
            Dogs
          </button>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="columns-2 gap-4 px-4 pt-2 space-y-4">
        {MOCK_POSTS.map((post) => (
          <Link to={`/post/${post.id}`} key={post.id} className="break-inside-avoid block group">
            <div className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-transform active:scale-95">
              <img
                src={post.image}
                alt="Post"
                className="w-full object-cover h-auto"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                    <img src={post.user.avatar} className="w-6 h-6 rounded-full border border-white" alt={post.user.username} />
                    <span className="text-xs font-bold truncate max-w-[80px]">{post.user.username}</span>
                </div>
                <div className="flex gap-2">
                    <span className="material-symbols-outlined !text-sm">favorite</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
        {/* Repeating posts to fill grid for demo */}
         {MOCK_POSTS.map((post) => (
          <Link to={`/post/${post.id}`} key={`${post.id}_duplicate`} className="break-inside-avoid block group">
            <div className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-transform active:scale-95">
              <img
                src={post.image}
                alt="Post"
                className="w-full object-cover h-auto"
                loading="lazy"
              />
               <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                    <img src={post.user.avatar} className="w-6 h-6 rounded-full border border-white" alt={post.user.username} />
                    <span className="text-xs font-bold truncate max-w-[80px]">{post.user.username}</span>
                </div>
                <div className="flex gap-2">
                    <span className="material-symbols-outlined !text-sm">favorite</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
