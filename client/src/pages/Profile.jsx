import React from "react";

function Profile() {
  const user = {
    name: "Ram",
    email: "ram@email.com",
    posts: [
      {
        id: 1,
        title: "Hidden Waterfall",
        district: "Satara",
      },
      {
        id: 2,
        title: "Village Temple",
        district: "Sangli",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h2 className="text-2xl font-bold mb-2">{user.name}</h2>

          <p className="text-gray-600">{user.email}</p>

          <p className="mt-2 text-sm text-gray-500">
            Total Posts: {user.posts.length}
          </p>
        </div>

        {/* User Posts */}
        <h3 className="text-xl font-semibold mb-4">Your Places</h3>

        <div className="space-y-4">
          {user.posts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-4 rounded-lg shadow-sm border"
            >
              <h4 className="font-semibold text-gray-800">{post.title}</h4>

              <p className="text-sm text-gray-500">📍 {post.district}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Profile;
