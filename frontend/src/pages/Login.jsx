
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BrainCircuit,
  Sparkles,
} from "lucide-react";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle login submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Step 1: Authenticate user
      const response = await fetch(
        "http://127.0.0.1:8000/api/token/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: formData.username,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      // Step 2: Validate credentials
      if (!response.ok) {
        setError(
          data.detail || "Invalid username or password"
        );
        return;
      }

      // Step 3: Store JWT tokens
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      // Step 4: Fetch logged-in user profile
      const userResponse = await fetch(
        "http://127.0.0.1:8000/api/accounts/me/",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${data.access}`,
            "Content-Type": "application/json",
          },
        }
      );

      const userData = await userResponse.json();

      // Step 5: Validate profile response
      if (!userResponse.ok) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");

        setError("Unable to retrieve user profile");
        return;
      }

      // Step 6: Validate user role
      if (
        userData.role !== "candidate" &&
        userData.role !== "recruiter"
      ) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("user");

        setError("Invalid user role");
        return;
      }

      // Step 7: Store user information
      localStorage.setItem(
        "user",
        JSON.stringify(userData)
      );

      // Step 8: Redirect based on role
      if (userData.role === "candidate") {
        navigate("/candidate-dashboard");
      } else {
        navigate("/recruiter-dashboard");
      }

    } catch (error) {
      console.error("Login error:", error);
      setError("Server connection failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      {/* LEFT PANEL */}
      <section className="login-left">

        <Link to="/" className="login-brand">
          <BrainCircuit size={30} />
          <h2>
            HireMind <span>AI</span>
          </h2>
        </Link>

        <div className="login-left-content">

          <p className="login-eyebrow">
            <Sparkles size={15} />
            INTELLIGENT RECRUITMENT
          </p>

          <h1>
            Welcome
            <br />
            <span>Back.</span>
          </h1>

          <div className="login-red-line"></div>

          <p className="login-description">
            Your intelligent recruitment workspace.
            <br />
            Discover talent. Make smarter decisions.
          </p>

          <div className="login-highlights">

            <div>
              <span>01</span>
              <p>AI-Powered Resume Intelligence</p>
            </div>

            <div>
              <span>02</span>
              <p>Intelligent Candidate Matching</p>
            </div>

            <div>
              <span>03</span>
              <p>Smarter Recruitment Workflows</p>
            </div>

          </div>

        </div>

        <div className="login-left-footer">
          HIREMIND AI / RECRUITMENT INTELLIGENCE
        </div>

      </section>

      {/* RIGHT PANEL */}
      <section className="login-right">

        <div className="login-form-container">

          <Link to="/" className="login-mobile-brand">
            <BrainCircuit size={27} />
            HireMind <span>AI</span>
          </Link>

          <div className="login-heading">

            <p className="login-eyebrow">
              ACCOUNT ACCESS
            </p>

            <h1>
              Sign In<span>.</span>
            </h1>

            <p>
              Enter your credentials to access your account.
            </p>

          </div>

          {/* LOGIN FORM */}
          <form
            className="login-form"
            onSubmit={handleSubmit}
          >

            {/* USERNAME */}
            <div className="login-field">

              <label>Username</label>

              <div className="login-input">

                <Mail size={18} />

                <input
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="login-field">

              <label>Password</label>

              <div className="login-input">

                <Lock size={18} />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>

            </div>

            {/* OPTIONS */}
            <div className="login-options">

              <label className="remember-me">
                <input type="checkbox" />
                Remember me
              </label>

              <Link to="/forgot-password">
                Forgot password?
              </Link>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="login-error">
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Sign In"}

              {!loading && (
                <ArrowRight size={18} />
              )}

            </button>

          </form>

          {/* REGISTER LINK */}
          <div className="login-register">
            Don't have an account?
            <Link to="/register">
              {" "}Create Account
            </Link>
          </div>

          {/* FOOTER */}
          <p className="login-bottom-text">
            © 2026 HireMind AI. All rights reserved.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Login;
