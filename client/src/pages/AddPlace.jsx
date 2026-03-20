import React, { useState } from "react";

function AddPlace() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [district, setDistrict] = useState("");
  const [state, setState] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const placeData = {
      title,
      description,
      district,
      state,
      image,
    };

    console.log("Place Data:", placeData);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Share a New Place
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Place Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Place Name
            </label>

            <input
              type="text"
              placeholder="Enter place name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              placeholder="Describe the place"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* District */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              District
            </label>

            <input
              type="text"
              placeholder="Enter district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              State
            </label>

            <input
              type="text"
              placeholder="Enter state"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Image
            </label>

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="mt-1"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Post Place
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPlace;
