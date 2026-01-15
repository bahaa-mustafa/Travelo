import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomInputField from "../../../../components/common/CustomInputField";
import { registerTourist } from "../../../../api/authApi";
import Swal from "sweetalert2";

// ================= Zod Schema =================
const signUpTouristSchema = z
  .object({
    name: z.string().min(3),
    email: z.string().email(),
    phone: z.string().min(10),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
    policy: z.boolean().refine((val) => val),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function SignUpTouristForm() {
  const navigate = useNavigate();
  const { register, handleSubmit, setError, formState: { errors } } = useForm({
    resolver: zodResolver(signUpTouristSchema),
    mode: "onChange",
  });

  const onSubmit = async (data) => {
    try {
      const payload = {
        userName: data.name,
        email: data.email,
        phoneNumber: data.phone,
        password: data.password,
        confirmPassword: data.confirmPassword,
        clientUri: "http://localhost:5173"
      };

      await registerTourist(payload);

      Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: "Redirecting to login...",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {

      // 🔹 التعديل الوحيد هنا 👇
      console.log("STATUS:", err.response?.status);
      console.log("SERVER ERROR DATA:", err.response?.data);

      const backendErrors = err.response?.data;

      if (!backendErrors) {
        setError("email", {
          type: "manual",
          message: "حدث خطأ في الاتصال بالسيرفر، حاولي مرة أخرى",
        });
        return;
      }

      const errorMessage =
        typeof backendErrors === "string"
          ? backendErrors.toLowerCase()
          : JSON.stringify(backendErrors).toLowerCase();

      if (errorMessage.includes("email") || errorMessage.includes("username")) {
        setError("email", {
          type: "manual",
          message: "هذا البريد الإلكتروني مسجل بالفعل أو غير صالح",
        });
        return;
      }

      if (errorMessage.includes("phone")) {
        setError("phone", {
          type: "manual",
          message: "رقم الهاتف هذا مستخدم من قبل",
        });
        return;
      }

      setError("email", {
        type: "manual",
        message: "حدث خطأ ما، يرجى المحاولة مرة أخرى",
      });
    }
  };

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSubmit)}>
      <CustomInputField label="Name" id="name" placeholder="Enter your name" register={register("name")} error={errors.name} />
      <CustomInputField label="Email" id="email" type="email" placeholder="Enter your email" register={register("email")} error={errors.email} />
      <CustomInputField label="Phone Number" id="phone" type="tel" placeholder="Enter your phone number" register={register("phone")} error={errors.phone} />
      <CustomInputField label="Password" id="password" placeholder="***************" register={register("password")} error={errors.password} isPassword />
      <CustomInputField label="Confirm Password" id="confirmPassword" placeholder="***************" register={register("confirmPassword")} error={errors.confirmPassword} isPassword />

      <div className="flex flex-col mb-4">
        <div className="flex items-start">
          <input type="checkbox" {...register("policy")} />
          <p className="pl-2 text-[14px]">
            I agree to all the <span className="text-[#FF8682] font-semibold">Terms</span> and <span className="text-[#FF8682] font-semibold">Privacy Policies</span>
          </p>
        </div>
        {errors.policy && <p className="text-red-500 text-sm mt-1">{errors.policy.message}</p>}
      </div>

      <button type="submit" className="bg-[#27A599] text-[#112211] w-full p-2.5 rounded-lg text-[24px] font-semibold cursor-pointer hover:text-white transition-colors">
        Create Account
      </button>

      <p className="text-center text-[14px] mt-2">
        Already have an account? <Link to="/login" className="text-[#B72618] font-semibold">Login</Link>
      </p>
    </form>
  );
}
