import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
// import { TbLogout } from "react-icons/tb";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const email = user?.email || "";
  const firstLetter = email.charAt(0).toUpperCase();
  const photoURL = user?.photoURL || null;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        borderBottom: "1px solid #ddd",
      }}
    >
      {/* Left Side */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <img
          src="/src/assets/300635934_398279679056971_302713020694623688_n.png"
          alt="MPI Logo"
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
          }}
        />
        <h2 className="font-bold">MPI</h2>
      </div>

      {/* Center Menu */}
      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/content">Content</Link>
      </div>

      {/* Right Side */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        {/* Add navbar dropdown */}
        <div>
          {!user ? (
            <Link to="/login" className="font-bold">Login</Link>
          ) : (
            <div className="relative flex gap-3" ref={dropdownRef}>

                   <button className='btn btn-circle'>
                    🔔
                </button>

              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="focus:outline-none"
              >
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt={email}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                    {firstLetter}
                  </div>
                )}
              </button>

              {dropdownOpen && (
                <div className="absolute top-12 right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border z-50">
                  <div className="px-4 py-3 border-b">
                    <p className="font-semibold">{email}</p>
                    <p className="text-xs text-gray-500">{user.role}</p>
                  </div>

                  <Link
                    to={
                      user.role === "teacher"
                        ? "/teacher/dashboard"
                        : "/student/dashboard"
                    }
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* old  */}

        <Link
          to="/get-started"
          style={{
            background: "oklch(22.8% 0.013 107.4)",
            color: "oklch(97.1% 0.013 17.38)",
            padding: "8px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
