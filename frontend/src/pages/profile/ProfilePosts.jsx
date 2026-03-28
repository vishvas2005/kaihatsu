import React, { useEffect, useState } from "react";
import { getUserPosts } from "../../Api/User.api";
import Postcard from "../../components/Postcard";

function ProfilePosts({ userId }) {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    const res = await getUserPosts(userId);
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, [userId]);

  return (
    <div className="flex nowrap items-center mt-6 ml-10 gap-10">
      {posts.map((post) => (
        <Postcard 
          key={post._id}
          post={post}
          refreshFeed={fetchPosts}
        />
      ))}
    </div>
  );
}

export default ProfilePosts;

