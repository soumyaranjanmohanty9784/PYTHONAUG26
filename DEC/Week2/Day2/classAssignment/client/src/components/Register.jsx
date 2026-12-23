import { useState } from "react";
import axios from "axios";
import {User, Mail,Lock,Eye, EyeOff,} from "lucide-react";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setErrors({});

    if (formData.password !== formData.confirmPassword) {
      setErrors({
        confirmPassword: ["Passwords do not match"],
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/register/",
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 201) {
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        setMessage("Account created successfully!");

        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
      }
    } catch (error) {
      const data = error.response?.data;

      setErrors(data?.errors || data || {});
      setMessage(
        error.response?.status === 400
          ? "Please check your details."
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const showError = (field) => {
    const error = errors[field];

    if (!error) return null;

    return (
      <p className="text-red-500 text-[11px] mt-1">
        {Array.isArray(error) ? error.join(", ") : error}
      </p>
    );
  };

  const inputClass = "w-full h-[47px] bg-white rounded-xl pl-12 pr-11 text-[13px] outline-none focus:ring-2 focus:ring-[#55a719]/30";

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-[4.2%] py-5"
      style={{
        backgroundImage: "url('/sprout-bg.png')",
      }}
    >

      {/* LEFT CONTENT */}

      <div className="hidden md:flex flex-col self-stretch justify-between text-white">

        <h1 className="text-[29px] font-bold tracking-wide mt-1">
          Sprout
        </h1>

        <div className="mb-[104%]">
          <h2 className="text-[42px] mt-16 lg:text-[54px] font-bold leading-[1.1] tracking-tight">
            Every big thing
            <br />
            starts small.
          </h2>

          <p className="text-[19px] mt-7 font-medium">
            Create an account and continue growing.
          </p>
        </div>

      </div>

{/* REGISTER CARD */}

      <div className="w-full max-w-[448px] bg-[#fff3e9] rounded-[27px] shadow-xl px-7 sm:px-10 py-7 sm:py-8 mx-auto md:mx-0">

        <h2 className="text-[27px] font-medium text-center text-[#302719] mb-2">
          Create your account
        </h2>

        <p className="text-center text-[12px] text-gray-500 mb-5">
          Start your journey with Sprout.
        </p>

        {message && (
          <p className="text-center text-xs text-red-600 mb-3">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">

{/* USERNAME */}

          <div>
            <label className="text-[12px] font-medium text-[#302719]">
              Username
            </label>

            <div className="relative mt-1.5">
              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#514735]"
              />

              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your username"
                className={inputClass}
                required
              />
            </div>

            {showError("username")}
          </div>

{/* EMAIL */}

          <div>
            <label className="text-[12px] font-medium text-[#302719]">
              Email address
            </label>

            <div className="relative mt-1.5">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#514735]"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={inputClass}
                required
              />
            </div>

            {showError("email")}
          </div>

          {/* PASSWORD */}

          <div>
            <label className="text-[12px] font-medium text-[#302719]">
              Password
            </label>

            <div className="relative mt-1.5">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#514735]"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={inputClass}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {showError("password")}
          </div>

{/* CONFIRM PASSWORD */}

          <div>
            <label className="text-[12px] font-medium text-[#302719]">
              Confirm password
            </label>

            <div className="relative mt-1.5">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#514735]"
              />

              <input
                type={showConfirm ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className={inputClass}
                required
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {showError("confirmPassword")}
          </div>

{/* REGISTER BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[47px] bg-[#55a719] hover:bg-[#489314] text-white rounded-xl text-[14px] font-medium transition duration-300 disabled:opacity-50 mt-2"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>

{/* DIVIDER */}

        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-[#b9aa9d]" />
          <span className="text-[12px] text-gray-500">or</span>
          <div className="flex-1 h-px bg-[#b9aa9d]" />
        </div>

{/* GOOGLE BUTTON */}

        <button
          type="button"
          className="w-full h-[47px] bg-white rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition"
        >
          <span className="text-xl font-bold text-[#4285F4]">
            G
          </span>

          <span className="text-[13px] font-medium text-[#302719]">
            Continue with Google
          </span>
        </button>

{/* LOGIN LINK */}

        <p className="text-center text-[12px] mt-5 text-[#302719]">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-[#55a719] font-semibold"
          >
            Log in
          </a>
        </p>

      </div>

    </div>
  );
}

export default Register;