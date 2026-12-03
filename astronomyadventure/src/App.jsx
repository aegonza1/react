

import { Routes, Route } from "react-router-dom";

import Navbar from "./components/navBar";
import ProtectedRoute from "./components/protectedRoute";

import Home from "./pages/home";
import Login from "./pages/login";
import Explore from "./pages/explore";
import Constellations from "./pages/constellations";
import Contact from "./pages/contact";
import Footer from "./components/footer";

import "./App.css";

function App() {
  return (
    <>
      <div className="app-container">
      <Navbar />

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Pages requiring login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/explore" element={<Explore />} />
          <Route path="/constellations" element={<Constellations />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>

      <Footer/>
      </div>
    </>
  );
}

export default App;
