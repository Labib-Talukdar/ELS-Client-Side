// import { Route, Routes } from 'react-router-dom';
// import PublicLayout from '../layouts/PublicLayout';
// import Home from '../pages/Home';
// import About from '../pages/About';
// import Courses from '../pages/Courses'
// import Content from '../pages/Content'
// import Login from '../pages/Login';
// import TeacherLayout from '../layouts/TeacherLayout';
// import TeacherDashboard from '../pages/teacher/TeacherDashboard';
// import StudentLayout from '../layouts/StudentLayout';
// import StudentDashboard from '../pages/student/StudentDashboard';

// const AppRoutes = () => {
//     return (
//          <Routes>
//             <Route element={<PublicLayout></PublicLayout>}>
//                 <Route path='/' element={<Home></Home>}></Route>
//                 <Route path='/about' element={<About></About>}></Route>
//                 <Route path='/courses' element={<Courses></Courses>}></Route>
//                 <Route path='/content' element={<Content></Content>}></Route>
//                 <Route path='/login' element={<Login></Login>}></Route>
//             </Route>

//             {/* student route */}
//             <Route element={<StudentLayout></StudentLayout>}>
//                 <Route path="/student/dashboard" element={<StudentDashboard></StudentDashboard>}></Route>
//             </Route>

//             {/* teacher route */}
//             <Route element={<TeacherLayout></TeacherLayout>}>
//                 <Route path="/teacher/dashboard" element={<TeacherDashboard></TeacherDashboard>}></Route>

//             </Route>
//          </Routes>
//     );
// };

// export default AppRoutes;


 








import { createBrowserRouter } from "react-router-dom";
import PublicLayout from '../layouts/PublicLayout';
import Home from '../pages/Home';
import About from '../pages/About'
import Courses from '../pages/Courses'
import Content from '../pages/Content'
import Login from '../pages/Login'
import StudentLayout from '../layouts/StudentLayout'
import StudentDashboard from '../pages/student/StudentDashboard'
import TeacherLayout from '../layouts/TeacherLayout'
import TeacherDashboard from '../pages/teacher/TeacherDashboard'
import TeacherCourses from "../pages/teacher/TeacherCourses";
import TeacherVideos from "../pages/teacher/TeacherVideos";
import TeacherAssignments from "../pages/teacher/TeacherAssignments";
import TeacherStudents from "../pages/teacher/TeacherStudents";
import AddCourse from "../pages/teacher/AddCourses";
import CourseDetails from "../pages/teacher/CourseDetails";
import AddVideo from "../pages/teacher/AddVideo";
import WatchVideo from "../pages/teacher/WatchVideo";
import EditCourses from "../pages/teacher/EditCourses";

const router = createBrowserRouter([
    {
        path: "/",
        element: <PublicLayout></PublicLayout>,
        children: [
            {index: true, element: <Home></Home>},
            {path: "about", element: <About></About>},
            {path: "courses", element: <Courses></Courses>}, 
            {path: "content", element: <Content></Content>},
            {path: "Login", element: <Login></Login>}
        ]
    },

    {
        path:"/student",
        element: <StudentLayout></StudentLayout>,
        children: [
            {
                path: "dashboard",
                element:  <StudentDashboard></StudentDashboard>
            }
        ]
    }, 
    
    {
        path:"/teacher",
        element: <TeacherLayout></TeacherLayout>,
        children: [
            {
                path: "dashboard",
                element: <TeacherDashboard></TeacherDashboard>
            }, 
            {
                path: "/teacher/courses", 
                element: <TeacherCourses></TeacherCourses>
            },
            {
                path: '/teacher/videos', 
                element: <TeacherVideos></TeacherVideos>
            }, 
            {
                path: "/teacher/assignments",
                element: <TeacherAssignments></TeacherAssignments>
 
            }, 
           {
                path: "/teacher/students",
                element: <TeacherStudents></TeacherStudents>
           }, 
           {
            path: 'add-courses', 
            element: <AddCourse></AddCourse>
           },
           {
            path: "courses/:id",
            element: <CourseDetails></CourseDetails>
           },
           {
            path: "courses/edit/:id",
            element: <EditCourses></EditCourses>
           },
           {
                path: "courses/:id/add-video", 
                element: <AddVideo></AddVideo>
           },
           {
            path: "video/:id",
            element: <WatchVideo></WatchVideo>
           }
        ]
    }
]);


export default router;
