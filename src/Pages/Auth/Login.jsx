import LoginImg from "/assets/images/forgetpassword.png";
import facebook from "/assets/images/facebook-icon.png";
import google from "/assets/images/google-icon.png";
import apple from "/assets/images/apple-icon.png";
import logo from "/assets/icons/GG.png";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/authApi";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isAuth } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({
        email,
        password,
        rememberMe: true,
      });

      // localStorage.setItem("token", res.data.token);
      // console.log(res.data.data);

      login(res.data.data.token);
      navigate("/");
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="h-screen flex items-center justify-center main-font">
      <div className="w-[90%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Side */}
          <div className="py-20">
            {/* Logo */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 mb-10">
                <p className="text-4xl lg:text-6xl logo-font">Travel</p>
                <img src={logo} className="w-12.5 h-11.5" alt="logo" />
              </div>
              <Link
                to={"/"}
                className="text-gray-500 font-semibold hover:text-gray-600 lg:pe-40"
              >
                Back to Home
              </Link>
            </div>

            <h2 className="text-4xl font-bold text-[#112211] mb-2">Login</h2>
            <p className="text-[#737373] mb-8">
              Login to access your Globe account
            </p>

            {/* Form */}
            <form
              onSubmit={handleLogin}
              className="flex flex-col gap-4 lg:w-[70%]"
            >
              <div>
                <label className="block mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john.doe@gmail.com"
                  className="w-full p-2 border border-gray-400 rounded-md"
                />
              </div>

              <div>
                <label className="block mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full p-2 border border-gray-400 rounded-md"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <Link
                  to="/forget-password"
                  className="text-[#29bbac] hover:underline"
                >
                  Forgot Password
                </Link>
              </div>

              <button
                type="submit"
                disabled={!email || !password}
                className="mt-4 p-2 text-lg font-medium rounded-md text-white bg-[#29bbac] hover:bg-[#22a39a] disabled:opacity-50"
              >
                Login
              </button>
            </form>

            <p className="mt-6 text-sm">
              Don’t have an account
              <Link
                to="/signup"
                className="text-[#29bbac] font-medium ms-1 hover:text-[#1e9189]"
              >
                Sign up
              </Link>
            </p>

            {/* Social */}
            {/* <div className="mt-8 md:w-[70%]">
              <p className="text-sm text-center text-[#737373] mb-4">
                Or login with
              </p>

              <div className="flex items-center justify-between">
                <img src={facebook} className="cursor-pointer" />
                <img src={google} className="cursor-pointer" />
                <img src={apple} className="cursor-pointer" />
              </div>
            </div> */}
          </div>

          {/* Right Side */}
          <div className="hidden lg:block w-154 h-204 py-20">
            <img
              src={LoginImg}
              alt="Login Image"
              className="w-full h-full object-cover
              rounded-tl-[100px] rounded-tr-[30px]
              rounded-br-[100px] rounded-bl-[30px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
