import { useEffect, useState } from "react";
import NotFound from "../NotFound/NotFound";
import axiosClient from "./../../../axiosClient";
import { Logo } from "./components/Logo";
import SideImg from "./components/SideImg";
import { Eye, LucideEyeOff } from "lucide-react";
import { Link } from "react-router-dom";

export default function VerifyPasswordCode() {
  const [token, setToken] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [show, setShow] = useState({
    password: false,
    confirmPassword: false,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    const emailParam = params.get("email");

    if (tokenParam && emailParam) {
      setToken(tokenParam);
      setEmail(emailParam);
    }
  }, []);

  if (!token || !email) {
    return <NotFound />;
  }

  // console.log("tokenis: ", (token));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      // console.log("reset data is: ", JSON.stringify({
      //   password,
      //   confirmPassword,
      //   email,
      //   token: encodeURIComponent(token),
      // }));

      await axiosClient.post("/Auth/reset-password", {
        password,
        confirmPassword,
        email,
        token: encodeURIComponent(token),
      });
      setSuccess(true);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Something went wrong, please try again"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side – Form */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="mb-4">
            <Logo />
          </div>

          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Reset your password
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Create a new password for your account
          </p>

          {success ? (
            <>
              <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-green-700 text-sm">
                Password reset successfully. You can now login with your new
                password.
              </div>
              <Link to="/login" className="block text-center text-white hover:text-gray-50 mt-4 bg-[#29bbac] hover:bg-[#69d6cc] px-4 py-2 rounded-lg text-sm font-medium">
                Go to Login
              </Link>
            </>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Email
                </label>
                <input
                  value={email}
                  readOnly
                  className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm"
                />
              </div>

              <div className="relative">
                <label className="block text-sm text-gray-600 mb-1">
                  New password
                </label>
                <input
                  type={show.password ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  required
                />
                <span
                  onClick={() =>
                    setShow((prev) => ({ ...prev, password: !prev.password }))
                  }
                  className="absolute right-3 top-2/3 -translate-y-1/2 cursor-pointer"
                >
                  {show.password ? (
                    <LucideEyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </span>
              </div>

              <div className="relative">
                <label className="block text-sm text-gray-600 mb-1">
                  Confirm password
                </label>
                <input
                  type={show.confirmPassword ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                  required
                />
                <span
                  onClick={() =>
                    setShow((prev) => ({
                      ...prev,
                      confirmPassword: !prev.confirmPassword,
                    }))
                  }
                  className="absolute right-3 top-2/3 -translate-y-1/2 cursor-pointer"
                >
                  {show.confirmPassword ? (
                    <LucideEyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </span>
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-indigo-600 py-2 text-white text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-60"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Right side – Image / Gradient */}
      <div />
      <SideImg />
    </div>
  );
}
