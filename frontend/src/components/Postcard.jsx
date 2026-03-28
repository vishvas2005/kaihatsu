import React, { useState } from 'react'
import { GoCommentDiscussion } from "react-icons/go";
import { PiShareThin } from "react-icons/pi";
import { FaEye } from "react-icons/fa";
import { commentpost, likepost, unlikepost } from '../Api/Post.api';

function Postcard({ post, refreshFeed }) {

  const [comment, setComment] = useState("");
  const [showComments, setShowComments] = useState(false);

  const token = localStorage.getItem("token");
  const userId = token ? JSON.parse(atob(token.split(".")[1])).id : null;

  const isLiked = post.likes?.includes(userId);

  // LIKE / UNLIKE
  const handleLike = async () => {
    if (isLiked) {
      await unlikepost(post._id);
    } else {
      await likepost(post._id);
    }
    refreshFeed();
  };

  // COMMENT
  const handleComment = async () => {
    if (!comment.trim()) return;
    await commentpost(post._id, comment);
    setComment("");
    refreshFeed();
  };

  return (
    <div className="h-fit w-[43vw] mt-4 rounded-[40px] overflow-hidden shadow-lg m-2 relative bg-white">

      {/* COMMENT MODAL */}
      {showComments && (
        <div className="absolute inset-0 bg-black/90 z-50 rounded-[40px] flex flex-col">

          {/* Header */}
          <div className="flex justify-between px-6 py-4 text-white font-semibold">
            <p>Comments</p>
            <button onClick={() => setShowComments(false)}>✕</button>
          </div>

          {/* Comments List */}
          <div className="flex-1 overflow-y-auto px-4 space-y-3 text-white hide-scrollbar">
            {post.comments?.length === 0 && (
              <p className="text-center text-gray-400">No comments yet 😭</p>
            )}

            {post.comments?.map((c) => (
              <div key={c._id} className="flex gap-2">
                <div className="h-10 w-10 bg-white rounded-full"></div>
                <div className="bg-[#1f1f1f] px-4 py-2 rounded-xl w-full">
                  <p className="text-blue-400 text-sm">{c.user?.name}</p>
                  <p className="text-sm">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Input */}
          <div className="px-4 py-3 flex gap-2">
            <input
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 bg-[#1f1f1f] text-white px-4 py-2 rounded-full outline-none"
            />
            <button onClick={handleComment} className="bg-blue-500 px-4 rounded-full text-white">
              Send
            </button>
          </div>
        </div>
      )}
      
      {/* USER */}
        <div className="flex items-center gap-2 px-4 mt-6">
        <div className="h-10 w-10 bg-gray-300 rounded-full"></div>
        <p className="font-bold">{post.user?.name}</p>
        <button className="ml-auto bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-[neubook]">
          Follow
        </button>
      </div>

      {/* CONTENT */}
      <p className="px-4 mt-2 text-black font-[neu]">{post.content}</p>
      <p className="px-5 text-xs text-gray-600">{new Date(post.createdAt).toLocaleString()}</p>

      {/* VIEWS */}
      <p className="px-5 text-xs flex gap-1 items-center text-gray-600">
        <FaEye /> 1M views
      </p>


      {/* ACTIONS */}
      <div className="flex justify-around items-center mt-2">

        {/* LIKE */}
        <button onClick={handleLike} className="flex gap-1 items-center">
          <span className="text-xl">{isLiked ? "💖" : "🤍"}</span>
          {post.likes?.length}
        </button>

        {/* COMMENT */}
        <button onClick={() => setShowComments(true)} className="flex gap-1 items-center">
          <GoCommentDiscussion className="text-lg" />
          {post.comments?.length}
        </button>

        {/* SHARE */}
        <button className="flex gap-1 items-center">
          <PiShareThin className="text-lg" />
          Share
        </button>

      </div>
      <div className='h-5'></div>
    </div>
  );
}

export default Postcard;
