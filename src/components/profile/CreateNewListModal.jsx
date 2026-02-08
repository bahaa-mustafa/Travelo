import React, { useState } from "react";

const CreateNewListModal = ({ setIsOpen, onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    userName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    cityId: 1,
  });

  const [errors, setErrors] = useState({});

  /* ================= VALIDATION ================= */
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Restaurant name is required";
    if (!form.description.trim()) newErrors.description = "Location is required";
    if (!form.userName.trim()) newErrors.userName = "Username is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Invalid email format";
    if (!form.phoneNumber.trim())
      newErrors.phoneNumber = "Phone number is required";
    if (!form.password || form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = () => {
    if (!validate()) return;

    onAdd(form); // ✅ فقط إرسال البيانات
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
        <h2 className="text-3xl font-semibold mb-6">
          Add New Restaurant
        </h2>

        <div className="grid grid-cols-2 gap-4">

          {/* Name */}
          <Input
            label="Restaurant Name"
            name="name"
            value={form.name}
            error={errors.name}
            onChange={handleChange}
          />

          {/* Location */}
          <Input
            label="Location"
            name="description"
            value={form.description}
            error={errors.description}
            onChange={handleChange}
          />

          {/* Username */}
          <Input
            label="Username"
            name="userName"
            value={form.userName}
            error={errors.userName}
            onChange={handleChange}
          />

          {/* Email */}
          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            error={errors.email}
            onChange={handleChange}
          />

          {/* Phone */}
          <Input
            label="Phone Number"
            name="phoneNumber"
            value={form.phoneNumber}
            error={errors.phoneNumber}
            onChange={handleChange}
          />

          {/* Password */}
          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            error={errors.password}
            onChange={handleChange}
          />

          {/* Confirm Password */}
          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            error={errors.confirmPassword}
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
            Add Restaurant
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= INPUT COMPONENT ================= */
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

export default CreateNewListModal;
