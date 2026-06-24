import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const navigate = useNavigate()
  const { register,handleSubmit } = useForm();


  // use auth for google
  const {loginWithGoogle, setUser} = useAuth();

  const handledGoogleSignIn = async () => {
    try {
      const result = await loginWithGoogle();

      if (result && result.success){

        if (result.user.role === "teacher") navigate("/teacher/dashboard");
        else navigate("/student/dashboard")
    }
  }  catch ( error) {
    alert("google failed", error)
  }
  };



    const onsubmit = async (data)  => {
      console.log(data)

    
      const targetUrl = activeTab === "signin" ? "http://localhost:5000/login" : "http://localhost:5000/register";
       const res = await fetch(targetUrl, {
        method: "POST", 
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
       });

      const result = await res.json();
       

      if(result.success){
        // login success save code localstorage
        if(result.token) {
          localStorage.setItem("token", result.token);
          localStorage.setItem("user", JSON.stringify(result.user));
          setUser(result.user);
        }

        if(result.user.role === "teacher"){
          navigate("/teacher/dashboard")
        }
         else if (result.user.role === "student"){
          navigate("/student/dashboard")
        }
      }
    }
 

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center shadow-2xl">
      <div className="w-full max-w-sm rounded-3xl border bg-white p-3 shadow-sm sm:p-4">
        {/* Tabs */}

        <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
          <button
            onClick={() => setActiveTab("signin")}
            className={`flex-1 cursor-pointer rounded-lg py-2.5 transition
            ${activeTab === "signin" ? "bg-black text-amber-50 shadow" : ""}`}
          >
            Sign in
          </button>

          <button
            onClick={() => setActiveTab("signup")}
            className={`flex-1 cursor-pointer rounded-lg py-2.5 transition
            ${activeTab === "signup" ? "bg-black text-amber-50 shadow" : ""}`}
          >
            Sign up
          </button>
        </div>

        {/* Title */}

        <h2 className="  text-xl font-semibold mb-4">
          {activeTab === "signin"
            ? "Sign in to your account"
            : "Create an account"}
        </h2>

        {/* Form */}

        <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">
          {/* Username */}

          <div>
            <label className="block mb-2">Email</label>

            <input
              type="text"
              {...register("email", {required: true,pattern: /@gmail.com/})}
              placeholder="Enter Email"
              className="
                w-full
                rounded-lg
                border
                px-3
                py-2
                outline-none
                focus:ring-2
                focus:ring-black
              "
            />
          </div>

          {/* Password */}

          <div>
            <label className="block mb-2">Password</label>

            <input
              type="password"
              {...register("password", {required: true, pattern:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/})}
              placeholder="Password"
              className="
                w-full
                rounded-lg
                border
                px-3
                py-2
                outline-none
                focus:ring-2
                focus:ring-black
              "
            />
          </div>

          {/* Confirm  Role*/}

          {activeTab === "signup" && (
            <div>
              <label className="block mb-2">Role</label>

              <select {...register("role")} className="w-full rounded-lg border px-3 py-2"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>
          )}

          {/* Submit */}

          <button
            className="
              btn
              h-12
              w-full
              rounded-lg
              bg-black
              text-white
              py-2.5
              font-semibold
            "
          >
            {activeTab === "signin" ? "Sign in" : "Create Account"}
          </button>
        </form>

        {/* Divider */}

        <div className="relative my-6">
          <div className="border-b"></div>

          <span
            className="
              absolute
              left-1/2
              -translate-x-1/2
              -translate-y-1/2
              bg-white
              px-2
              text-gray-400
            "
          >
            Or
          </span>
        </div>

        {/* Social */}

        <div className="space-y-3">
          <button onClick={handledGoogleSignIn} className="btn w-full h-12 py-2.5 rounded-lg bg-black text-white ">
          <svg aria-label="Google logo" role="3" width="16" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
           Login with Google
          </button>

          
        </div>
      </div>
    </div>
  );
}
