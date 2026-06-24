import { useForm } from "react-hook-form";

 

const AddCourse = () => {
    const {register,handleSubmit,reset} = useForm();

    const onSubmit = async (data) => {
      // from localstorage logged in teacher of info 
      const user = JSON.parse(localStorage.getItem("user"));
      const email = user?.email;

      if(!email){
        alert("please login again!");
        return;
      }

        const courseData = {
            ...data,
            teacherEmail: user?.email, // teacher email save 
            createdAt: new Date()
        };

        const res = await fetch("http://localhost:5000/courses", {
            method: "POST", 
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(courseData)
        });
        const result = await res.json();

        if(result.insertedId){
            alert("courses added Successfully");
            reset()
        }
    }

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Add New Subject
      </h1>

      <form
         onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >

        <input
          type="text"
          placeholder="Subject Name"
          className="input input-bordered w-full"
          {...register("subjectName")}
        />

        <input
          type="text"
          placeholder="Subject Code"
          className="input input-bordered w-full"
          {...register("subjectCode")}
        />

        <textarea
          placeholder="Description"
          className="textarea textarea-bordered w-full"
          {...register("description")}
        />

        <input
          type="text"
          placeholder="Thumbnail URL"
          className="input input-bordered w-full"
          {...register("thumbnail")}
        />

        <button
          className="btn btn-primary w-full"
        >
          Create Subject
        </button>

      </form>

    </div>
  );
};

export default AddCourse;