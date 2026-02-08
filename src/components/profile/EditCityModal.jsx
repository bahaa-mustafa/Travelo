import React, { useState } from "react";

const EditCityModal = ({ setIsOpen, city, onUpdate }) => {

  const [name, setName] = useState(city.name);
  const [country, setCountry] = useState(city.country);
  const [description, setDescription] = useState(city.description);
  const [imgFile, setImgFile] = useState(null);
  if (!city || !city.id) return null; // تأكد أن المدينة صالحة

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ name, country, description, imgFile });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-xl w-[500px]">
        <h2 className="text-2xl font-semibold mb-4">Edit City</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="City Name"
            className="border p-2 rounded"
          />
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
            className="border p-2 rounded"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="border p-2 rounded"
          />
          <input type="file" onChange={(e) => setImgFile(e.target.files[0])} />
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-gray-200 rounded"
            >
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCityModal;
