import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { createPost } from '../../Api/Post.api';
import { FaBackward } from 'react-icons/fa';

function CreatePost() {
    const[loading , setLoading] = useState(false);
    const[content , setContent]  = useState("")
    const[error , seterror] = useState("")
    const navigate = useNavigate()
    const handlesubmit = async (e) =>{
        e.preventDefault();
        if(!content.trim()){
            return seterror("Write atleast somthing for post");
          }
        try{
         setLoading(true);
         seterror("");

         await createPost({content});
         navigate("/feed");

        }catch(err){
            seterror(err.response?.data?.message || "Failed to create post")
        }finally{
            setLoading(false)
        }
    }
  return (
    <div className='h-screen w-full'>
      <div className="createpost">
        <div className="content">
            <p className='text-[25px] font-bold font-[neu] tracking-wide ml-10 mt-5'>Create Post </p>
            {error && (
                <p className="text-[14px] font-[neu] text-red-400">{error}</p>
            )}
           <form onSubmit={handlesubmit}>
           <textarea value={content}  rows={6} placeholder='What on your mind....' onChange={(e)=> setContent(e.target.value)} className='h-40 w-[50vw] bg-zinc-200 rounded-md m-10 p-2 font-[neu] tracking-wide' name="Text" id=""></textarea>

           <button  disabled={loading} className='absolute text-white bg-black shadow-md p-3 pl-[10vw] pr-[10vw] font-[neu] tracking-wider rounded-md top-[43vh] left-[15vw] '>{loading ? "posting..." : "post"}</button>
           <div className="button absolute bg-black top-[43.5vh] left-[40vw] p-3 text-center rounded-full border">
        <Link to="/feed"><FaBackward className="text-[13px] text-white" /></Link>
        </div>
           </form>
        </div>
      </div>
    </div>
  )
}

export default CreatePost
