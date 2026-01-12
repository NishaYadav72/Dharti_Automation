import React, { useState } from "react";
import axios from "axios";

const ServiceDetailsManager = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:8000/api/service-details/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Service detail added!");
      setTitle(""); setDescription(""); setImage(null);
    } catch (error) {
      console.error(error);
      alert("Error uploading service detail");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Add Service Details</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          accept="image/*"
          required
        />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Add Service
        </button>
      </form>
    </div>
  );
};

export default ServiceDetailsManager;
