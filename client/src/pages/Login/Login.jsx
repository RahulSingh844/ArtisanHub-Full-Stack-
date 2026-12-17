import { Link, useNavigate } from "react-router-dom";
import MainLayout from "../../components/layout/MainLayout";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import axios from "axios";

function Login() {

  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!formData.email || !formData.password) {

      setError("Please fill all the fields.");
      return;

    }

    try {

      setError("");
      setLoading(true);


      // Send login data to backend

      const response = await axios.post(
        "http://localhost:5050/api/auth/login",
        formData
      );


      // Get token and user from backend
      const { token, user } = response.data;
      // Store user
      login(user, token);
      // Go to home page
      navigate("/");

    } catch (error) {

      console.log("Login Error:", error);

      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };


  return (
    <MainLayout>

      <div className="min-h-[85vh] flex items-center justify-center bg-gray-50 px-4">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          <h1 className="text-3xl font-bold text-center">
            Welcome Back
          </h1>

          <p className="text-center text-gray-500 mt-2">
            Login to your ArtisanHub account
          </p>


          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >


            {/* Email */}

            <div>

              <label className="font-medium">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="mt-2 w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>


            {/* Password */}

            <div>

              <label className="font-medium">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="mt-2 w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

            </div>


            {/* Forgot Password */}

            <div className="text-right">

              <Link
                to="/forgot-password"
                className="text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>

            </div>


            {/* Error */}

            {error && (
              <p className="text-red-500 text-sm text-center">
                {error}
              </p>
            )}


            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
            >

              {loading ? "Logging in..." : "Login"}

            </button>


          </form>


          <p className="text-center mt-6">

            Don't have an account?

            <Link
              to="/register"
              className="text-blue-600 ml-2 hover:underline"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </MainLayout>
  );
}

export default Login;