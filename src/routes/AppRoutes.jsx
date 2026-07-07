 
import { createBrowserRouter } from "react-router-dom";
import PublicLayout from '../layouts/PublicLayout';
import ProtectedRoute from "./ProtectedRoute";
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
        element: <ProtectedRoute role="student">
            <StudentLayout></StudentLayout>
        </ProtectedRoute>,
        children: [
            {
                path: "dashboard",
                element:  <ProtectedRoute role="student">
                    <StudentDashboard></StudentDashboard>
                </ProtectedRoute>
            }
        ]
    }, 
    
    {
        path:"/teacher",
        element: <ProtectedRoute role="teacher">
             <TeacherLayout></TeacherLayout>
        </ProtectedRoute>,
        children: [
            {
                path: "dashboard",
                element: <ProtectedRoute role="teacher">
                     <TeacherDashboard></TeacherDashboard>
                </ProtectedRoute>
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
