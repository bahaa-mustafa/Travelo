import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import G from "/assets/icons/GG.png";
import photo from "/assets/images/RECTANGLE.png";
import eyee from "/assets/icons/close.png";
import openEye from "/assets/icons/open.png";
import "../auth.css";
import { registerTourist } from "../../api/authApi";
 import Swal from 'sweetalert2';

export default function SignUPT() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const schema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters long"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 characters long"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z.string().min(8, "Confirm password must be at least 8 characters long"),
    checkbox: z.boolean().refine((value) => value, "You must agree to the terms and conditions"),
  }).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

  const navigate = useNavigate();

  // استيراد setError من useForm
  const { register, handleSubmit, setError, formState: { errors } } = useForm({
    mode: "onChange",
    resolver: zodResolver(schema)
  });


// ... داخل الدالة onSubmit ...
const onSubmit = async (data) => {
  try {
    const payload = {
      userName: data.name,
      email: data.email,
      phoneNumber: data.phone,
      password: data.password,
      confirmPassword: data.confirmPassword,
    };
    await registerTourist(payload);
    
    // تنبيه بالنجاح قبل التوجيه
    Swal.fire({
      icon: 'success',
      title: 'Registration Successful!',
      text: 'Redirecting to login...',
      timer: 2000,
      showConfirmButton: false
    });

    setTimeout(() => navigate("/login"), 2000);
} catch (error) {
  // 1. استخراج الرسالة من السيرفر
  const backendErrors = error.response?.data;
  const errorMessage = typeof backendErrors === 'string' ? backendErrors : JSON.stringify(backendErrors);

  // 2. فحص إذا كان الخطأ متعلق بالإيميل أو اسم المستخدم)
  if (errorMessage.toLowerCase().includes("email") || errorMessage.toLowerCase().includes("username")) {
    setError("email", {
      type: "manual",
      message: "هذا البريد الإلكتروني مسجل بالفعل أو غير صالح",
    });
    return;
  }

  // 3. فحص إذا كان الخطأ متعلق برقم الهاتف
  if (errorMessage.toLowerCase().includes("phone")) {
    setError("phone", {
      type: "manual",
      message: "رقم الهاتف هذا مستخدم من قبل",
    });
    return;
  }

  // 4. معالجة المصفوفة (Array) إذا كان الـ Backend يرسلها بهذا الشكل
  if (Array.isArray(backendErrors)) {
    backendErrors.forEach((err) => {
      const field = err.code?.toLowerCase().includes("phone") ? "phone" : "email";
      setError(field, { type: "manual", message: err.description });
    });
    return;
  }

  // أي خطأ آخر
  setError("email", {
    type: "manual",
    message: "حدث خطأ ما، يرجى المحاولة مرة أخرى",
  });
}

  return (
    <div className="flex flex-row gap-24 mt-[5px]">
      <div className="mt-[104px] ml-[125px] gap-16 w-[414px] h-[762px]">
        <div className="flex flex-row items-center gap-2">
          <p className="text-[64px] monotype-corsiva">Travel</p>
          <img className="w-[50px] h-[46px]" src={G} alt="Logo" />
        </div>
        <h3 className="text-[24px] mb-8 text-[#112211]">
          Sign Up <span className="text-[#112211] w-6 h-6">&gt;</span> Tourist
        </h3>
        <form className="flex flex-col gap-4 w-full max-w-md" onSubmit={handleSubmit(onSubmit)}>
          {/* Name */}
          <div className="flex flex-col">
            <label htmlFor="name">Name</label>
            <input {...register("name")} />
            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
          </div>
          {/* Email */}
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <input {...register("email")} />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
          </div>
          {/* Phone */}
          <div className="flex flex-col">
            <label htmlFor="phone">Phone</label>
            <input {...register("phone")} />
            {errors.phone && <p className="text-red-500">{errors.phone.message}</p>}
          </div>
          {/* Password */}
          <div className="flex flex-col">
            <label htmlFor="password">Password</label>
            <input {...register("password")} type={showPassword ? "text" : "password"} />
            {errors.password && <p className="text-red-500">{errors.password.message}</p>}
          </div>
          {/* Confirm Password */}
          <div className="flex flex-col">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input {...register("confirmPassword")} type={showConfirmPassword ? "text" : "password"} />
            {errors.confirmPassword && <p className="text-red-500">{errors.confirmPassword.message}</p>}
          </div>
          {/* Checkbox */}
          <div className="flex flex-row items-center">
            <input type="checkbox" {...register("checkbox")} />
            <span>I agree to Terms and Privacy</span>
          </div>
          <button type="submit">Create Account</button>
        </form>
      </div>
    </div>
  );
}
}
