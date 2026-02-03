import ForgetImg from "/assets/images/forgetpassword.png";
import facebook from "/assets/images/facebook-icon.png";
import google from "/assets/images/google-icon.png";
import apple from "/assets/images/apple-icon.png";
import logo from "/assets/icons/GG.png";
import { FaChevronLeft } from "react-icons/fa";
import { Link, Navigate, useNavigate } from "react-router-dom";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axiosClient from "../../../axiosClient";
import toast from "react-hot-toast";
import { useAuth } from "../../contexts/AuthContext";

const forggetPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
});

const ForgetPassword = () => {
  const { isAuth } = useAuth();
  if(isAuth){
    return <Navigate to="/" replace />;
  }
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forggetPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      await axiosClient.post("/Auth/forgot-password", {
        Email: data.email.trim(),
        ClientUri: import.meta.env.VITE_FRONTEND_URL + "verify-password",
      });

      toast.success("check your email.");
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message;

      if (message === "Invalid Email") {
        setError("email", {
          type: "server",
          message: "If this email exists, a verification link has been sent.",
        });
      } else {
        setError("email", {
          type: "server",
          message: "Something went wrong. Please try again.",
        });
      }
    }
  };

  return (
    <section className="h-screen flex items-center justify-center main-font">
      <div className="w-[90%] mx-auto ">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* left side */}
          <div className="py-20">
            <div className="flex  items-center gap-2">
              <p className="text-4xl  md:text-6xl  logo-font">Travel</p>
              <img className="w-12.5 h-11.5" src={logo} />
            </div>

            <div>
              <span className="flex items-center gap-2 my-10 text-sm font-medium text-[#112211]">
                <FaChevronLeft /> <Link to={"/Login"}>Back to login</Link>
              </span>
            </div>

            <div>
              <h2 className="text-4xl font-bold ">Forgot your password?</h2>
              <p className="w-[70%] py-5 text-[#737373]">
                Don’t worry, happens to all of us. Enter your email below to
                recover your password
              </p>
            </div>

            <div>
              <form
                className="flex flex-col gap-2.5"
                onSubmit={handleSubmit(onSubmit)}
              >
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  placeholder="john.doe@gmail.com"
                  {...register("email")}
                  id="email"
                  className="p-2 md:w-[70%] border border-gray-400 rounded-md "
                />
                {errors.email && (
                  <p className="text-red-500 text-sm md:w-[70%]">
                    {errors.email.message}
                  </p>
                )}
                <button
                  type="submit"
                  className="md:text-2xl font-medium p-2 rounded-md md:w-[70%] text-[#112211] bg-teal-500 hover:bg-teal-600 my-5"
                >
                  Submit
                </button>
              </form>

              <div className="md:w-[70%] mx-auto ">
                <p className="text-sm font-bold text-[#737373]">
                  Send Verify code to your Email
                </p>
                <span className="text-sm  text-[#737373] text-center pl-12">
                  {" "}
                  Or login with
                </span>
              </div>

              <div className="md:w-[70%]   flex items-center justify-between">
                <img
                  src={facebook}
                  alt="facebook icon"
                  className="cursor-pointer"
                />
                <img
                  src={google}
                  alt="google icon"
                  className="cursor-pointer"
                />
                <img src={apple} alt="apple icon" className="cursor-pointer" />
              </div>
            </div>
          </div>

          {/*Right side */}
          <div className="hidden md:block w-154 h-204 py-20 ">
            <img
              src={ForgetImg}
              alt="forgetpassword Image"
              className="w-full h-full object-cover rounded-tl-[100px] rounded-tr-[30px] rounded-br-[100px] rounded-bl-[30px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgetPassword;
