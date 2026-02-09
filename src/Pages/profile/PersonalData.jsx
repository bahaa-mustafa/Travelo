// ProfilePage.jsx
import { FaCamera } from "react-icons/fa";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGlobe,
  FiCalendar,
  FiUser,
} from "react-icons/fi";
import { MdOutlineWc } from "react-icons/md";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { changePassword } from "../../api/authApi";
import axiosClient from "../../../axiosClient";

const PersonalData = () => {
  const [value, setValue] = useState();
  const [open, setOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  const [date, setDate] = useState(null);
  const [form, setForm] = useState({
    userName: "",
    email: "",
    phoneNumber: "",
    gender: "",
    address: "",
  });

  const queryClient = useQueryClient();
  const token =
    localStorage.getItem("token") || localStorage.getItem("accessToken");

  const {
    data: profile,
    isLoading: loading,
    error: profileError,
  } = useQuery({
    queryKey: ["profile", token],
    enabled: !!token,
    queryFn: async () => {
      if (!token) {
        throw new Error("Missing auth token.");
      }
      const res = await axiosClient.get("/Auth/Get_User_Profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data?.data ?? null;
    },
  });

  useEffect(() => {
    if (!profile) return;
    setForm({
      userName: profile?.userName || "",
      email: profile?.email || "",
      phoneNumber: profile?.phoneNumber || "",
      gender: profile?.gender || "",
      address: profile?.address || "",
    });
    if (profile?.phoneNumber) {
      setValue(profile.phoneNumber);
    }
    if (profile?.dateOfBirth) {
      const parsed = new Date(profile.dateOfBirth);
      setDate(Number.isNaN(parsed.getTime()) ? null : parsed);
    } else {
      setDate(null);
    }
  }, [profile]);

  const updateProfile = useMutation({
    mutationFn: async (payload) => {
      if (!token) {
        throw new Error("Missing auth token.");
      }
      const res = await axiosClient.patch("/Auth/edit_ProfileData", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data?.data ?? null;
    },
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(["profile", token], data);
      } else {
        queryClient.invalidateQueries({ queryKey: ["profile", token] });
      }
      setSaveSuccess("Profile updated successfully.");
    },
    onError: (err) => {
      console.error("Error updating profile:", err);
      setSaveError(
        err.response?.data?.message || "Failed to update profile."
      );
    },
  });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveError("");
    setSaveSuccess("");

    const payload = {
      userName: form.userName,
      email: form.email,
      phoneNumber: value || form.phoneNumber || "",
      gender: form.gender || null,
      address: form.address || null,
      dateOfBirth: date ? date.toISOString() : null,
    };

    try {
      await updateProfile.mutateAsync(payload);
    } finally {
      setSaving(false);
    }
  };
  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      alert("Please fill all fields");
      return;
    }

    try {
      await changePassword({
        currentPassword,
        newPassword,
      });

      alert("Password changed successfully");
      setOpen(false);
      setCurrentPassword("");
      setNewPassword("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <>
      {/* Header */}
      <div className="h-full pb-6 ">
        <div className="flex  items-center p-7 justify-between mb-8 bg-white rounded-2xl ">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <img
              src={
                profile?.profilePictureUrl ||
                "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              }
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{profile?.userName || "User"}</h1>
              <p className="text-sm text-gray-500 mt-1 flex flex-col">
                {profile?.email || "No email provided"}
                <span className="">{profile?.role || "Tourst"}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {/* <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
    <FaCamera size={18} />
    Edit
  </button> */}

            <button
              onClick={() => setOpen(true)}
              className="px-5 lg:px-3 py-1  rounded bg-[#29bbac] main-font  font-medium text-[15px] lg:text-[15px]"
            >
              Change Password
            </button>
          </div>
        </div>

        {/* Form */}
        {loading && <p className="text-gray-500 mb-4">Loading...</p>}
        {!token && <p className="text-red-500 mb-4">Missing auth token.</p>}
        {profileError && (
          <p className="text-red-500 mb-4">
            {profileError.message || "Failed to load profile."}
          </p>
        )}
        {saveError && <p className="text-red-500 mb-4">{saveError}</p>}
        {saveSuccess && <p className="text-green-600 mb-4">{saveSuccess}</p>}
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-7 rounded-2xl "
        >
          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              First Name
            </label>
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={form.userName.split(" ")[0] || ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    userName: `${e.target.value} ${prev.userName
                      .split(" ")
                      .slice(1)
                      .join(" ")}`.trim(),
                  }))
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
              />
            </div>
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Name
            </label>
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={form.userName.split(" ").slice(1).join(" ") || ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    userName:
                      `${prev.userName.split(" ")[0] || ""} ${e.target.value}`.trim(),
                  }))
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
              />
            </div>
          </div>

          {/* Phone Number */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <div className="relative flex items-center pl-10 pr-4 py-2 border border-gray-300 rounded-lg appearance-none">
              <PhoneInput
                placeholder="Enter phone number"
                value={value}
                onChange={(val) => {
                  setValue(val);
                  setForm((prev) => ({ ...prev, phoneNumber: val || "" }));
                }}
                // defaultCountry="EG"
              />
            </div>
          </div>

          <div className="flex justify-between">
            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <div className="relative">
                <MdOutlineWc className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <select
                  value={form.gender || ""}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  className="w-[200px] pl-10 pr-4 py-2 border border-gray-300 rounded-lg appearance-none"
                >
                  <option value="">Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Birthday */}

            <div className="w-[200px] relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Birthday
              </label>
              <DatePicker
                selected={date}
                onChange={(date) => setDate(date)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                dateFormat="MM/dd/yyyy"
              />
              <FiCalendar className="absolute left-3 bottom-1/5 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
          {/* Country */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Country
            </label>
            <div className="relative">
              <FiGlobe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg  appearance-none">
                <option value="">United States</option>
                <option value="uk">United Kingdom</option>
                <option value="ca">Canada</option>
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <div className="relative">
              <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={form.address}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, address: e.target.value }))
                }
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </div>

          {/* Zip Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zip Code
            </label>
            <input
              type="text"
              defaultValue="90210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg "
            />
          </div>
          <div></div>
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => {
                setForm({
                  userName: profile?.userName || "",
                  email: profile?.email || "",
                  phoneNumber: profile?.phoneNumber || "",
                  gender: profile?.gender || "",
                  address: profile?.address || "",
                });
                setValue(profile?.phoneNumber || "");
                setDate(
                  profile?.dateOfBirth ? new Date(profile.dateOfBirth) : null,
                );
                setSaveError("");
                setSaveSuccess("");
              }}
              className="px-12 py-2 border border-gray-500 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-opacity-20">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl relative">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Change Password
            </h2>

            <div className="grid grid-cols-1 gap-4">
              <input
                type="password"
                placeholder="Current Password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />

              <input
                type="password"
                placeholder="New Password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded-lg text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleChangePassword}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PersonalData;
