import React from "react";
import { Link, useLocation } from "react-router-dom";

export const BottomNav: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 w-full max-w-md mx-auto">
      <div className="relative h-24 flex items-end">
        {/* Floating Action Button */}
        <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none">
          <Link
            to="/new-post"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 pointer-events-auto transform transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined !text-4xl">add</span>
          </Link>
        </div>

        {/* Tab Bar */}
        <div className="flex h-20 flex-1 justify-around items-center rounded-t-3xl bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.05)] pt-2 pb-2">
          <Link
            to="/"
            className={`flex flex-1 flex-col items-center justify-center gap-1 ${
              isActive("/") ? "text-primary" : "text-text-muted"
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                isActive("/") ? "fill" : ""
              }`}
            >
              home
            </span>
            <span className="text-[10px] font-bold">Home</span>
          </Link>

          <Link
            to="/explore"
            className={`flex flex-1 flex-col items-center justify-center gap-1 ${
              isActive("/explore") ? "text-primary" : "text-text-muted"
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                isActive("/explore") ? "fill" : ""
              }`}
            >
              search
            </span>
            <span className="text-[10px] font-bold">Search</span>
          </Link>

          {/* Spacer for FAB */}
          <div className="flex-1"></div>

          <Link
            to="/alerts"
            className={`flex flex-1 flex-col items-center justify-center gap-1 ${
              isActive("/alerts") ? "text-primary" : "text-text-muted"
            }`}
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="text-[10px] font-bold">Alerts</span>
          </Link>

          <Link
            to="/profile"
            className={`flex flex-1 flex-col items-center justify-center gap-1 ${
              isActive("/profile") ? "text-primary" : "text-text-muted"
            }`}
          >
            <span
              className={`material-symbols-outlined ${
                isActive("/profile") ? "fill" : ""
              }`}
            >
              person
            </span>
            <span className="text-[10px] font-bold">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
