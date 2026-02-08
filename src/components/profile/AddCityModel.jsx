import React, { useState } from "react";

const AddCityModal = ({ setIsOpen, onAdd }) => {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [imgFile, setImgFile] = useState(null);
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!name || !country || !imgFile || !description) {
      alert("Please fill in all fields!");
      return;
    }

    onAdd({ name, country, description, imgFile }); // تمرير البيانات للأب
    setName("");
    setCountry("");
    setDescription("");
    setImgFile(null);
    setIsOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-content-center bg-black/50 p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-[700px] py-[50px] px-11 rounded-2xl bg-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-[32px] font-medium text-gray-900 mb-6">
          Add New City
        </h2>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="City Name"
            className="px-4 py-2 border rounded-xl border-[#B5BAC2]"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Country"
            className="px-4 py-2 border rounded-xl border-[#B5BAC2]"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            className="px-4 py-2 border rounded-xl border-[#B5BAC2]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <input
            type="file"
            onChange={(e) => setImgFile(e.target.files[0])}
            className="px-4 py-2 border rounded-xl border-[#B5BAC2]"
          />

          <button
            onClick={handleAdd}
            className="mt-4 text-white bg-[#27A599] px-6 py-2 rounded-xl"
          >
            Add City
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCityModal;
