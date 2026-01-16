// ProfilePage.jsx
import React from 'react';
import { FaCamera } from 'react-icons/fa';
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiCalendar, FiUser } from 'react-icons/fi';
import { MdOutlineWc } from 'react-icons/md';
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import { useState } from 'react'

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { changePassword } from '../../api/authApi';


  
const PersonalData = () => {
  const [value, setValue] = useState();
  const [open, setOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

const [date, setDate] = useState(new Date("1997-06-17"));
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
    alert(
      error.response?.data?.message || "Failed to change password"
    );
  }
};
  
return (
    <>
      {/* Header */}
       <div className="h-full pb-6 ">
      <div className="flex  items-center p-7 justify-between mb-8 bg-white rounded-2xl ">
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&h=100&q=80"
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
            <p className="text-sm text-gray-500 mt-1">
              Real-time information and activities of your prototype.
            </p>
            
          </div>
          
        </div>
        <div className="flex flex-col items-end gap-2">
  <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors">
    <FaCamera size={18} />
    Edit
  </button>

  <button
    onClick={() => setOpen(true)}
    className="px-5 lg:px-3 py-1  rounded bg-[#29bbac] main-font  font-medium text-[15px] lg:text-[15px]"
  >
    Change Password
  </button>
  
</div>


      </div>

      {/* Form */}
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-7 rounded-2xl ">
        {/* First Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              defaultValue="Emmily"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
            />
          </div>
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              defaultValue="Morgan"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
            />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              defaultValue="em***an@gmail.com"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg "
            />
          </div>
        </div>

        {/* Phone Number */}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <div className="relative flex items-center pl-10 pr-4 py-2 border border-gray-300 rounded-lg appearance-none">
            <PhoneInput
              placeholder="Enter phone number"
              value={value}
              onChange={setValue}
              defaultCountry="EG"
            />
          </div>
        </div>

        <div className='flex justify-between'>
          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
            <div className="relative">
              <MdOutlineWc className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select className="w-[200px] pl-10 pr-4 py-2 border border-gray-300 rounded-lg appearance-none">
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Birthday */}


    <div className="w-[200px] relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">Birthday</label>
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
          <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
          <div className="relative">
            <FiGlobe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg  appearance-none">
              <option value="">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
            </select>
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="">
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          <div className="relative">
            <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              defaultValue="123 Main Street, Spring"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        {/* Zip Code */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
          <input
            type="text"
            defaultValue="90210"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg "
          />
        </div>
        <div></div>
        <div className="flex justify-end gap-4 mt-8">
          <button className="px-12 py-2 border border-gray-500 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            Discard
          </button>
          <button className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors">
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