import React from "react";
import PostCard from "../components/PostCard";

function Home() {
  const posts = [
    {
      id: 1,
      title: "Hidden Waterfall",
      district: "Satara",
      state: "Maharashtra",
      description: "Beautiful waterfall hidden inside the forest.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      likes: 10,
    },
    {
      id: 2,
      title: "Village Temple",
      district: "Sangli",
      state: "Maharashtra",
      description: "Peaceful temple located near the river.",
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      likes: 5,
    },
    {
      id: 3,
      title: "Hill View Point",
      district: "Pune",
      state: "Maharashtra",
      description: "Amazing sunrise view from the hilltop.",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      likes: 8,
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-6">
      {/* Page Container */}
      <div className="max-w-2xl mx-auto px-4">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Discover Places
        </h1>

        {/* Feed */}
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default Home;
