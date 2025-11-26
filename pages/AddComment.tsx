import React from "react";
import { useNavigate } from "react-router-dom";
import { CURRENT_USER } from "../mockData";

export const AddComment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative flex flex-col h-screen w-full bg-cover bg-center"
      style={{
        backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD54BrMWxaPf5MTve-MuZOMB7LtL53yWEFB7JyeeYOEOgUIgCX_2NxxkS3VuajcwiY2LD2h4dzMQsVrOh-kNLzjvh0jk_arphmIWWjtd_ieS-f7jRA7S7TD2K9f1tToP546MibC8VLRLSCxq-IGxdRVcMydjjcuH-kva22_YEeN4alD8HAgOLS4of46v_OJ4MDAcdz4ceMR2Wd8Ixo-oD_jK-znbOkufNTamqS9WQIS8z1RqhbSFj2XRHxgoJHX_ejYBAmrK75Ssa8')`,
      }}
    >
      {/* Backdrop blur overlay */}
      <div className="absolute inset-0 bg-background-light/85 backdrop-blur-xl"></div>

      <div className="relative z-10 flex flex-col h-full p-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 text-text-main rounded-full hover:bg-black/5"
          >
            <span className="material-symbols-outlined !text-3xl">close</span>
          </button>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-text-main tracking-tight px-2">
          Add Comment
        </h1>

        {/* Composer */}
        <div className="mt-6 flex gap-4 px-2">
          <img
            src={CURRENT_USER.avatar}
            alt="My Avatar"
            className="h-12 w-12 rounded-full object-cover shadow-md border-2 border-white"
          />
          <div className="flex-1 flex flex-col">
            <textarea
              className="w-full h-48 bg-white/60 rounded-xl border-none p-4 text-text-main placeholder-text-muted focus:bg-white focus:ring-2 focus:ring-primary/50 text-lg resize-none shadow-inner"
              placeholder="What's on your paw?..."
              autoFocus
            ></textarea>
            <div className="text-right mt-2 text-sm font-bold text-secondary">
              0/280
            </div>
          </div>
        </div>

        <div className="flex-1"></div>

        {/* Submit */}
        <div className="mb-6 px-2">
          <button className="w-full h-14 rounded-full bg-accent-orange text-white text-lg font-bold shadow-xl shadow-accent-orange/30 active:scale-95 transition-transform">
            Post Comment
          </button>
        </div>
      </div>
    </div>
  );
};
