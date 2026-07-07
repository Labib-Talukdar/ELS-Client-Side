
import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {

    const {user} = useAuth();


    
    return (
        <nav style={{display: 'flex',justifyContent: 'space-between',alignItems: 'center',padding: '15px 40px',borderBottom: '1px solid #ddd'}}>
            {/* Left Side */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>

                <img
                    src="/src/assets/300635934_398279679056971_302713020694623688_n.png"
                    alt="MPI Logo"
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%'
                    }}/>
                <h2 className='font-bold'>MPI</h2>
            </div>

            {/* Center Menu */}
            <div
                style={{
                    display: 'flex',
                    gap: '20px'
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
                    display: 'flex',
                    alignItems: 'center',
                    gap: '15px'
                }}
            >
                

                {
                    user ? (
                        <Link to={user.role === "teacher" 
                            ? "/teacher/dashboard"
                            :"/student/dashboard"
                        }
                        className='font-bold'
                        >
                            Dashboard
                        </Link>
                    ): (
                        <Link to="/login" className='font-bold'>Login</Link>
                    )
                }

                

                <Link
                    to="/get-started"
                    style={{
                        background: 'oklch(22.8% 0.013 107.4)',
                        color:"oklch(97.1% 0.013 17.38)",
                        padding: '8px 16px',
                        borderRadius: '8px',
                        textDecoration: 'none',

                    }}
                >
                    Get Started
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;