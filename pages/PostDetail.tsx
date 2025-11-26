import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MOCK_POSTS, CURRENT_USER } from "../mockData";

export const PostDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // Fallback to detailed mock post if ID doesn't match generic ones
  const post =
    MOCK_POSTS.find((p) => p.id === id) ||
    MOCK_POSTS.find((p) => p.id === "p_detail_1")!;

  return (
    <div className="flex flex-col min-h-screen bg-background-light">
      {/* Header */}
      <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-black/5 bg-background-light/95 px-4 backdrop-blur-md">
        <button
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-text-main hover:bg-black/5 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-text-main">Post</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 pb-20">
        <div className="bg-white m-4 rounded-3xl shadow-sm overflow-hidden">
          {/* Post User Header */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary/10">
                <img
                  src={post.user.avatar}
                  alt={post.user.username}
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="font-bold text-text-main">
                {post.user.username}
              </span>
            </div>
            <button className="text-text-muted">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>

          {/* Main Image */}
          <div className="w-full bg-gray-100">
            <img
              src={post.image}
              alt="Post Content"
              className="w-full h-auto object-cover max-h-[500px]"
            />
          </div>

          {/* Interaction Bar */}
          <div className="flex items-center gap-6 px-5 py-4">
            <button className="flex items-center gap-2 group">
              <span className="material-symbols-outlined fill text-primary text-3xl group-active:scale-90 transition-transform">
                pets
              </span>
              <span className="font-bold text-primary text-sm">
                {post.likes.toLocaleString()}
              </span>
            </button>
            <button className="flex items-center gap-2 group">
              <span className="material-symbols-outlined text-text-main text-2xl group-active:scale-90 transition-transform">
                mode_comment
              </span>
              <span className="font-bold text-text-main text-sm">
                {post.commentsCount}
              </span>
            </button>
            <button className="flex items-center gap-2 group ml-auto">
              <span className="material-symbols-outlined text-text-main text-2xl group-active:scale-90 transition-transform">
                send
              </span>
            </button>
          </div>

          {/* Caption */}
          <div className="px-5 pb-5">
            <p className="text-text-main leading-relaxed">
              <span className="font-bold mr-2">{post.user.username}</span>
              {post.caption}
            </p>
            <p className="mt-2 text-xs text-text-muted uppercase font-bold tracking-wide">
              {post.timestamp}
            </p>
          </div>
        </div>

        {/* Comments Section */}
        <div className="px-5">
          <h3 className="mb-4 font-bold text-text-main text-lg">
            Comments ({post.commentsCount})
          </h3>
          <div className="space-y-4">
            {post.comments?.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.username}
                  className="h-8 w-8 rounded-full object-cover mt-1"
                />
                <div className="flex-1 rounded-2xl bg-white p-3 shadow-sm">
                  <p className="text-sm text-text-main leading-snug">
                    <span className="font-bold mr-1">
                      {comment.user.username}
                    </span>
                    {comment.text}
                  </p>
                </div>
              </div>
            ))}
             {/* Mock extra comments */}
             <div className="flex gap-3 opacity-60">
                <div className="h-8 w-8 rounded-full bg-gray-200 mt-1"></div>
                <div className="flex-1 h-12 rounded-2xl bg-white shadow-sm"></div>
             </div>
          </div>
        </div>
      </main>

      {/* Footer / Input */}
      <footer className="sticky bottom-0 z-20 flex items-center gap-3 border-t border-black/5 bg-background-light p-3">
        <img
          src={CURRENT_USER.avatar}
          alt="My Avatar"
          className="h-10 w-10 rounded-full object-cover border border-white shadow-sm"
        />
        <Link
          to={`/comment/${post.id}`}
          className="flex-1 rounded-full bg-white px-4 py-3 text-sm text-text-muted shadow-sm hover:bg-gray-50 text-left"
        >
          Add a beautiful comment...
        </Link>
        <button className="text-sm font-bold text-primary px-2">Post</button>
      </footer>
    </div>
  );
};
