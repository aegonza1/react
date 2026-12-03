import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { useState } from "react";

import { auth } from "../firebase/firebase";
import { useAuth } from "../firebase/AuthContext";

function Navbar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");

    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      setError("Unable to log out. Please try again.");
    }
  }

  return (
    <>
      <header className="navbar">
        <div className="logo">
          <Link to="/">
            <img
             src={`${import.meta.env.BASE_URL}logo.png`}
             alt="Astronomy Adventure logo"
             />
          </Link>
        </div>

        <nav>
          <Link to="/">Home</Link>

          {currentUser ? (
            <>
              <Link to="/contact">Contact Us</Link>
              <Link to="/constellations">Constellations</Link>
              <Link to="/explore">Explore Universe</Link>

              <button
                type="button"
                className="logout-button"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Sign Up / Login</Link>
          )}
        </nav>
      </header>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

export default Navbar;
