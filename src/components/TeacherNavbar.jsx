// import React from 'react';
 

// const TeacherNavbar = () => {
//     return (
//         <div className='bg-white shadow-sm px-6 py-4 flex justify-between items-center'>
          
//           <h1 className='text-2xl font-bold'>
//             Teacher Navbar
//           </h1>

//           <div className='flex gap-3'>
//             <button className='btn btn-circle'>
//                 🔔
//             </button>
//              <img
//           src="https://i.pravatar.cc/40"
//           alt=""
//           className="w-10 h-10 rounded-full"
//         />

//           </div>
//         </div>
//     );
// };

// export default TeacherNavbar;












import React from 'react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TeacherNavbar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    // localStorage থেকে user নাও
    const {user, logout} = useAuth();
    // const user = JSON.parse(localStorage.getItem("user"));
    const email = user?.email || "";
    const firstLetter = email.charAt(0).toUpperCase();
     

    // Google login এ photo থাকতে পারে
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

    // const handleLogout = () => {
    //     localStorage.removeItem("token");
    //     localStorage.removeItem("user");
    //     navigate("/");
    // };

    const handleLogout = () => {
      logout();
      navigate("/")
    }

    return (
        <div className='bg-white shadow-sm px-6 py-4 flex justify-between items-center'>

            <h1 className='text-2xl font-bold'>
                Teacher Navbar
            </h1>

            <div className='flex gap-3 items-center'>
                <button className='btn btn-circle'>
                    🔔
                </button>

                {/* Avatar */}
                <div className='relative' ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className='focus:outline-none'
                    >
                        {photoURL ? (
                            // Google login — photo আছে
                            <img
                                src={photoURL}
                                alt={email}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            // Normal login — email এর প্রথম অক্ষর দিয়ে avatar
                            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg cursor-pointer">
                                {firstLetter}
                            </div>
                        )}
                    </button>

                    {/* Dropdown */}
                    {dropdownOpen && (
                        <div className='absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border z-50'>
                            <div className='px-4 py-3 border-b'>
                                <p className='text-sm font-semibold truncate'>{email}</p>
                                <p className='text-xs text-gray-400'>{user?.role}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className='w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-b-xl'
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherNavbar;