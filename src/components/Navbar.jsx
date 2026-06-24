// import React from 'react';
// import { Link } from 'react-router';

// const Navbar = () => {
//     return (

//       <div>
//         <div>

//         </div>
//           <div>
//             <nav>
//                  <Link to="/">Home</Link>
//                  <Link to="about">About</Link>
//                  <Link to="courses">Courses</Link>
//                  <Link to="content">Content</Link>
//             </nav>
//         </div>
//       </div>
//     );
// };

// export default Navbar;





import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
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
                <Link to="/login" className='font-bold'>Login</Link>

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