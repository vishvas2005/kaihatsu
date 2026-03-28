import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registeruser } from '../../Api/Auth.api';
import Navbar from '../feed/Navbar';


function Register() {
    const navigate = useNavigate();
    const[name , setName] = useState("");
    const[email , setEmail] = useState("");
    const[password , setPassword] = useState("")
    const[loading , setLoading] = useState(false)
    const [error  , setError] = useState("")

    const submithandler = async (e) =>{
    e.preventDefault();
    setError("")
    if(!name || !email || !password){
    return setError("All fields are requires")
    }
    try{
        setLoading(true);
        const res = await registeruser({
            name,
            email,
            password
        })
       localStorage.setItem("token" , res.data.token);
       navigate("/feed")
    }catch(err){
     setError(err.response?.data.message || "registration failed");
    }finally{
        setLoading(false)
    }
    }
  return <>
    <div className='h-screen flex gap-1 bg-[#FCFCFD]'>
      
    <div className="left h-screen w-[50vw]">
    <img className='h-24 w-24 mt-[3vh] mx-auto' src="./logo.png" alt="" />
    <p className='font-light font-[neu] text-gray-400 text-[20px] text-center'>Welcome !</p>
    <h1 className='text-center text-[55px] font-[neubook] font-extrabold pl-3 text-[#232326]'>Signup to DCrew</h1>
    <form onSubmit={submithandler} className='ml-20 mt-6'>
    {error && (
            <p className="text-red-500 text-center mb-3">{error}</p>
          )}
      <p className='text-[16px] font-[neubook] font-[500] ml-1 tracking-tight'>Your name </p>
      <input  className='h-[7vh] w-[40vw] mt-1 border-[0.1px] border-gray-200 rounded-full pl-4 text-[14px] font-[neu] tracking-wide bg-[#FCFCFD] shadow-md outline-none ml-1' type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Your full Name here....' />

      <p className='mt-[4vh] text-[16px] font-[neubook] font-[500] ml-1 tracking-tight'>Email address </p>
      <input className='h-[7vh] w-[40vw] mt-1 border-[0.1px] border-gray-200 rounded-full pl-4 text-[14px] font-[neu] tracking-wide bg-[#FCFCFD] shadow-md outline-none ml-1' type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='example1234@gmail.com....' />

      <p className='mt-[4vh] text-[16px] font-[neubook] font-[500] ml-1 '>Password </p>
      <input className='h-[7vh] w-[40vw] mt-1 border-[0.1px] border-gray-200 rounded-full pl-4 text-[14px] font-[neu] tracking-wide bg-[#FCFCFD] shadow-md outline-none ml-1' type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='password1234***' />

      <button className='h-[7vh] w-[30vw] ml-[5vw] mt-10 border-[0.1px] boder-gray-200 rounded-full text-[14px] font-[neu] font-bold text-white bg-[#232326] tracking-wider shadow-md' disabled={loading}>{loading ? "creating account" : "signup"}</button>
      <p className='text-[15px] fomt-[neu] ml-[12vw] mt-1 font-regular'>Already have an account? <Link className='text-blue-700 font-[neu] font-regular' to='/login'>Login</Link> </p>
    </form>
    </div>
    <div className="right w-[50vw]">
      <img className='h-full w-full ' src="../ss.png" alt="" />
    </div>
  </div>
  </>
}

export default Register
