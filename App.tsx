import React from "react";
import { HashRouter, Routes, Route, Outlet } from "react-router-dom";
import { BottomNav } from "./components/BottomNav";
import { Feed } from "./pages/Feed";
import { Profile } from "./pages/Profile";
import { Explore } from "./pages/Explore";
import { PostDetail } from "./pages/PostDetail";
import { NewPost } from "./pages/NewPost";
import { AddComment } from "./pages/AddComment";

// Layout component that includes BottomNav
const MainLayout: React.FC = () => {
  return (
    <div className="max-w-md mx-auto bg-background-light min-h-screen shadow-2xl overflow-hidden relative">
      <Outlet />
      <BottomNav />
    </div>
  );
};

// FullScreen layout (no bottom nav)
const FullScreenLayout: React.FC = () => {
  return (
    <div className="max-w-md mx-auto bg-background-light min-h-screen shadow-2xl overflow-hidden relative">
      <Outlet />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Feed />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/alerts" element={<div className="p-10 text-center text-text-muted">Alerts Coming Soon</div>} />
        </Route>
        
        <Route element={<FullScreenLayout />}>
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/comment/:postId" element={<AddComment />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
