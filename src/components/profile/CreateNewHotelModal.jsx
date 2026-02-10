import React, { useState } from "react";

const CreateNewHotelModal = ({ setIsOpen, onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    location: "",
    price: "",
    rating: "",
    imageUrl: "",
    reviewsCount: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Hotel name is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (form.price === "" || Number.isNaN(Number(form.price)))
      newErrors.price = "Price must be a number";
    if (form.rating !== "" && Number.isNaN(Number(form.rating)))
      newErrors.rating = "Rating must be a number";
    if (form.reviewsCount !== "" && Number.isNaN(Number(form.reviewsCount)))
      newErrors.reviewsCount = "Reviews count must be a number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const payload = {
      ...form,
      price: Number(form.price),
      rating: form.rating === "" ? undefined : Number(form.rating),
      reviewsCount:
        form.reviewsCount === "" ? undefined : Number(form.reviewsCount),
    };

    onAdd(payload);
    setIsOpen(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-content-center bg-black/50"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-[700px] p-10 rounded-2xl bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-3xl font-semibold mb-6">Add New Hotel</h2>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Hotel Name"
            name="name"
            value={form.name}
            error={errors.name}
            onChange={handleChange}
          />

          <Input
            label="Location"
            name="location"
            value={form.location}
            error={errors.location}
            onChange={handleChange}
          />

          <Input
            label="Price"
            name="price"
            type="number"
            value={form.price}
            error={errors.price}
            onChange={handleChange}
          />

          <Input
            label="Rating"
            name="rating"
            type="number"
            value={form.rating}
            error={errors.rating}
            onChange={handleChange}
          />

          <Input
            label="Image URL"
            name="imageUrl"
            value={form.imageUrl}
            error={errors.imageUrl}
            onChange={handleChange}
          />

          <Input
            label="Reviews Count"
            name="reviewsCount"
            type="number"
            value={form.reviewsCount}
            error={errors.reviewsCount}
            onChange={handleChange}
          />
        </div>

        <div className="flex justify-end mt-8 gap-3">
          <button
            onClick={() => setIsOpen(false)}
            className="px-6 py-2 rounded-xl bg-gray-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 rounded-xl bg-[#27A599] text-white"
          >
            Add Hotel
          </button>
        </div>
      </div>
    </div>
  );
};

const Input = ({ label, error, ...props }) => (
  <div className="flex flex-col">
    <label className="mb-1 font-medium">
      {label} <span className="text-red-500">*</span>
    </label>
    <input
      {...props}
      className={`px-4 py-2 border rounded-xl ${
        error ? "border-red-500" : "border-gray-300"
      }`}
    />
    {error && <span className="text-sm text-red-500 mt-1">{error}</span>}
  </div>
);

export default CreateNewHotelModal;
