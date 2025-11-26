import React from "react";
import { useNavigate } from "react-router-dom";

export const NewPost: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen bg-background-light">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 text-text-main hover:bg-black/5 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined !text-3xl">close</span>
        </button>
        <h1 className="text-lg font-bold text-text-main">New Post</h1>
        <div className="w-11"></div>
      </header>

      <main className="flex-1 p-5 flex flex-col gap-6 overflow-y-auto">
        {/* Media Placeholder */}
        <div className="w-full aspect-square max-h-80 rounded-3xl border-2 border-dashed border-border-soft flex flex-col items-center justify-center gap-4 bg-white/50">
          <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined !text-4xl">
              add_photo_alternate
            </span>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-text-main">
              Tap to add photo/video
            </p>
            <p className="text-sm text-text-muted">
              Choose from gallery or take a new one.
            </p>
          </div>
          <button className="px-6 py-2 rounded-full bg-secondary/20 text-secondary text-sm font-bold">
            Select Media
          </button>
        </div>

        {/* Caption */}
        <textarea
            className="w-full bg-white rounded-2xl border-none p-4 text-text-main placeholder-text-muted/70 focus:ring-2 focus:ring-secondary/50 resize-none h-32 shadow-sm text-base"
            placeholder="Write a caption..."
        ></textarea>


        {/* Options */}
        <div className="flex flex-col gap-3">
          <button className="flex items-center w-full h-14 bg-white rounded-xl px-4 shadow-sm border border-transparent hover:border-border-soft transition-colors">
            <span className="material-symbols-outlined text-secondary mr-3">sell</span>
            <span className="font-medium text-text-main">Add Tags</span>
            <span className="material-symbols-outlined text-text-muted ml-auto">chevron_right</span>
          </button>
           <button className="flex items-center w-full h-14 bg-white rounded-xl px-4 shadow-sm border border-transparent hover:border-border-soft transition-colors">
            <span className="material-symbols-outlined text-secondary mr-3">location_on</span>
            <span className="font-medium text-text-main">Add Location</span>
            <span className="material-symbols-outlined text-text-muted ml-auto">chevron_right</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-5 pb-8 bg-background-light">
          <button className="w-full h-14 rounded-full bg-accent-orange text-white text-lg font-bold shadow-lg shadow-accent-orange/30 active:scale-95 transition-transform">
              Post
          </button>
      </footer>
    </div>
  );
};
