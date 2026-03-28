import React, { useEffect, useState } from 'react'
import Postcard from '../../components/Postcard'
import { getFeed } from '../../Api/Post.api';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

function Feed() {
    const [post , setPost] = useState([]);
    const[loading , setLoading] = useState(true);
    const [error , setError] = useState("")

    const fetchFeed = async ()=>{
        try{
         const res =await getFeed();
         const postData = res.data.post || res.data;
         setPost(Array.isArray(postData) ? postData : [])
        }catch(err){
         setError("Failed to load feed")
        }finally{
            setLoading(false)
        }
    }

    useEffect(() =>{
    fetchFeed();
    },[])

    if(loading) return <p>Loading feed......</p>
    if(error) return <p>{error}</p>
  return (
    <div className='min-h-screen bg-white'>
          <Navbar/>
       <div className='flex'>
        <div className="left w-[40vw]">
         <div className="proname h-fit w-[18vw] bg-[#F1EBF6] m-5 rounded-lg overflow-hidden shadow-lg">
           <div className="img h-[30vh] w-[18vw] overflow-hidden">
            <h1 className='absolute ml-10 mt-1 text-[18px] font-[neu] font-regular  tracking-wider'>Welcome Anand</h1>
            <img className='h-full w-full' src="./hello.jpg" alt="" />
           </div>
           <p className='text-center text-[16px] pt-1 font-[neu] font-bold text-gray-600 tracking-wider'>Share something</p>
           <Link to="/create" ><button className='h-8 w-[16vw] m-3 rounded-md text-white text-[16px] bg-[#A587E8] mt-1 text-[neubook]'>Post</button></Link>
           <div className="div h-5">

           </div>
         </div>

         <div className='suggestion h-[20vh] w-[18vw] bg-[#F1EBF6] m-5 rounded-lg overflow-hidden shadow-lg'>

         </div>
         <div className='suggestion h-[40vh] w-[20vw] bg-[#F1EBF6] rounded-lg overflow-hidden'>
          <img src="./image.jpg" alt="" />
         </div>
        </div>
       <div className='mid h-screen w-[40vw] w-full mt-3 overflow-y-auto hide-scrollbar'>
            <div className='ml-0'>
            {post.map((post)=>(
                <Postcard key={post._id} post={post} refreshFeed={fetchFeed}/>
            ))}
            </div>
        </div>
        <div className="right w-[70vw] overflow-hidden border-[2px] border-[#e6e7f6]">
         <img className='ml-[1px] scale-125 mt-2' src="./ss.png" alt="" />

         <div className="hashtags h-32 w-[26vw] bg-[#F1EBF6] shadow-lg rounded-[50px] ml-10 mt-14">

         </div>
        </div>
       </div>
    </div>
  )
}

export default Feed

