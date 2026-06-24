// import React from 'react';
// import { NavLink } from 'react-router-dom';
 

// const TeacherSidebar = () => {
//     return (
//         <div>
//              <aside className='w-h-screen h-full bg-slate-900 text-white p-5'>

//                 <h2 className='txt-2xl font-bold mb-8'>
//                     LMS Teacher
//                 </h2>

//                 <div className='flex  flex-col gap-4'>
//                       <NavLink to="/teacher/dashboard" className={({isActive}) => isActive? "bg-blue-500 text-white px-3 py-2 rounded" : "px-3 py-2"}>Dashboard</NavLink>
//                       <NavLink to="/teacher/courses">Courses</NavLink>
//                       <NavLink to="/teacher/videos">Videos</NavLink>
//                       <NavLink to="/teacher/assignments">Assignments</NavLink>
//                       <NavLink to="/teacher/students">Students</NavLink>
//                 </div>
//              </aside>
//         </div>
//     );
// };

// export default TeacherSidebar;


// update version 

import React from 'react';
import { NavLink } from 'react-router-dom';

const TeacherSidebar = () => {
    const navLinks = [
        {path: "/teacher/dashboard", label: "Dashboard"},
        {path: "/teacher/courses", label: "Courses"},
        {path: "/teacher/videos", label: "Videos"},
        {path: "/teacher/assignments", label: "Assignments"},
        {path: "/teacher/students", label: "Student"},
        {path: "/teacher/add-courses", label:"AddCourses"}
        
    ]

    const linkClass =  ({isActive}) => isActive ? "bg-blue-500 text-white px-3 py-2 rounded" : "px-3 py-2 text-white/80 hover:text-white"

    return (
        <div className='h-screen sticky top-0'>
            <aside className='w-64 h-full bg-slate-900 text-white p-5'>
                <h2 className='text-2xl font-bold mb-8'>LMS Teacher</h2>

                <div className='flex flex-col gap-4 '>
                     {navLinks.map((link) => (
                        <NavLink 
                        key={link.path}
                        to={link.path}
                        className={linkClass}
                        >
                            {link.label}
                        </NavLink>
                     ))}
                </div>
            </aside>
        </div>
    );
};

export default TeacherSidebar;