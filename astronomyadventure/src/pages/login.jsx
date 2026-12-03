
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "firebase/auth";

import { auth } from "../firebase/firebase";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setMessage("");

    // Check that passwords match when signing up
    if (!isLogin && password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // Log in an existing user
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      } else {
        // Create a new Firebase account
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
      }

      // Go to the Explore page after successful authentication
      navigate("/explore");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordReset() {
    setError("");
    setMessage("");

    if (!email) {
      setError("Please enter your email first.");
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent. Check your inbox!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function toggleForm() {
    setIsLogin(!isLogin);
    setError("");
    setMessage("");
    setPassword("");
    setConfirmPassword("");
  }

  return (
    <main className="auth-section">
      <div className="auth-container">

        <h1>
          {isLogin ? "WELCOME BACK!" : "JOIN THE ADVENTURE!"}
        </h1>

        <p>
          {isLogin
            ? "Log in to continue exploring the universe."
            : "Create an account to discover the wonders of space."}
        </p>

        <div className="auth-toggle">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={isLogin ? "active" : ""}
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={!isLogin ? "active" : ""}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            minLength={6}
            required
          />

          {!isLogin && (
            <>
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                autoComplete="new-password"
                minLength={6}
                required
              />
            </>
          )}

          {isLogin && (
            <button
              type="button"
              className="forgot-password"
              onClick={handlePasswordReset}
            >
              Forgot Password?
            </button>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Create Account"}
          </button>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

        </form>

        <p className="auth-footer">
          {isLogin
            ? "New to Astronomy Adventure? "
            : "Already have an account? "}

          <button type="button" onClick={toggleForm}>
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

      </div>
    </main>
  );
}

export default Login;