// import React, { useEffect, useState } from "react";

// const TeacherCourses = () => {

//     const [courses,setCourses] = useState([]);

//     useEffect(() => {
//         fetch("http://localhost:5000/courses"
//             .then(res => res.json())
//             .then(data => setCourses(data))
//         )
//     }, []);


//   return (
//     <div>
//        <h1>
//         All Subjects
//        </h1>
//        <div>
//             {
//                 courses.map(course => 
//                     <div key={course._id} className="card bg-base-100 shadow-xl">
//                         <figure >
//                             <img src={course.thumbnail} alt=""></img>
//                         </figure>

//                         <div className="card-body">
//                             <h2 className="card-title">
//                                 {course.subjectName}
//                             </h2>

//                             <p>
//                                 {course.subjectCode}
//                             </p>
//                         </div>


//                     </div>

                
                   
//                 )
//             }
//        </div>
//     </div>
//   );
// };

// export default TeacherCourses;



















import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
 

const TeacherCourses = () => {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));
    const email = user?.email;
    fetch(`http://localhost:5000/courses?email=${email}`)
      .then(res => res.json())
      .then(data => setCourses(data));

  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        All Subjects
      </h1>

      <div className="grid md:grid-cols-3 gap-5">

        {
          courses.map(course => (

            <div
              key={course._id}
              className="card bg-base-100 shadow-xl"
            >

              <figure>
                <img
                  src={course.thumbnail}
                  alt=""
                />
              </figure>

                <div className="card-body">
                <h3>{course.description}</h3>

                <h2 className="card-title">
                  {course.subjectName}
                </h2>

                <p>
                  {course.subjectCode}
                </p>
                <Link to={`/teacher/courses/${course._id}`}>
                    <button className="btn btn-primary">
                        Manage
                    </button>
                </Link>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
};

export default TeacherCourses;