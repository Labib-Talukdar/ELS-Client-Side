
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form"; // react-hook-form ইমপোর্ট করতে হবে

const EditCourses = () => {

  const { id } = useParams(); // useParams থেকে শুধু id আসবে
  console.log(id)
  const [course, setCourse] = useState({});
  const { register, handleSubmit, reset } = useForm(); // register এখান থেকে আসবে

  // ১. প্রথমে ডাটা ফেচ করে ফর্মে সেট করা
  useEffect(() => {
    fetch(`http://localhost:5000/courses/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCourse(data);
        reset(data); // ফর্মে ডিফল্ট ভ্যালু বসানোর জন্য reset ব্যবহার করা ভালো
      });
  }, [id, reset]);

  // ২. ফর্ম সাবমিট হলে ডাটা আপডেট করার ফাংশন
  const onSubmit = (data) => {
    fetch(`http://localhost:5000/courses/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data), // ফর্মেট করা নতুন ডাটা পাঠানো হচ্ছে
    })
      .then((res) => res.json())
      .then((result) => {
        console.log("Update success:", result);
        alert("Course updated successfully!");
      });
  };

  return (
    <div>
      <h2>Edit Course</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Subject Name:</label>
          <input defaultValue={course.subjectName || ""} {...register("subjectName")} />
        </div>

        <div>
          <label>Subject Code:</label>
          <input defaultValue={course.subjectCode || ""} {...register("subjectCode")} />
        </div>

        <button type="submit">Update Course</button>
      </form>
    </div>
  );
};

export default EditCourses;


 