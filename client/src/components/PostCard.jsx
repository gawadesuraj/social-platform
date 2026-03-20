import React, { useState } from "react";

function PostCard({ post }) {
  const [likes, setLikes] = useState(post.likes || 0);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
      {/* Image */}
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-60 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-800">{post.title}</h3>

        {/* Location */}
        <p className="text-sm text-gray-500 mt-1">
          📍 {post.district}, {post.state}
        </p>

        {/* Description */}
        <p className="text-gray-700 mt-3">{post.description}</p>

        {/* Actions */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={handleLike}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            ❤️ Like ({likes})
          </button>

          <button className="text-blue-600 hover:underline">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
