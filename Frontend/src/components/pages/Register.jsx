import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {toast} from 'react-toastify';
import { Link } from "react-router-dom";
import axiosInstance from "../../utils/axios";

const Register = () => {

  const navigate = useNavigate();
  const [error , setError]=useState("")

  const handleSubmit =  async (e) =>{

    e.preventDefault();

    const formData = new FormData(e.target)

    axiosInstance.post("/auth/register", {
      username : formData.get("username"),
      email : formData.get("email"),
      password : formData.get("password")
    })
    .then((res)=>{
      localStorage.setItem("token",res.data.token)
      navigate("/feed")
      toast.success("User registerd successfully")
    })
    .catch((err)=>{
       if(err.response){
        setError(err.response.data.message)
       }else{
        setError("something wen wrong try again")
       }
    })

  }

  return (
    <div className="flex h-screen w-screen justify-center items-center bg-zinc-400">
      <div className= "h-auto w-[300px] md:w-[400px] md:h-[480px] px-2 rounded-sm bg-white ">
         <form
           onSubmit={handleSubmit}
          className="flex flex-col gap-3 p-4 h-full w-full">
            <h1 className="text-2xl font-bold text-center text-pink-500">SignUp</h1>
            <label className="text-lg" htmlFor="name">Name</label>
            <input type="text" name="username" className="border py-1.5 px-2"/>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" className="border py-1.5 px-2"/>
            <label htmlFor="password">Password</label>
            <input type="password" name="password" className="border py-1.5 px-2"/>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button
            className="px-4 py-2 border cursor-pointer mt-5 bg-pink-600 text-white font-bold "
            type="submit" 
            >SignUp</button>
            <span className="text-center mt-2">Already have an account?
            <Link to={"/login"} className="text-blue-500 underline font-bold"> Login</Link>
            </span>
         </form>
      </div>
    </div>
  )
}

export default Register

