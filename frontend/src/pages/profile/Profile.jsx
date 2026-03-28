import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMyProfile, getUserProfile } from "../../Api/User.api";
import ProfileHeader from "./ProfileHeader";
import ProfilePosts from "./ProfilePosts";
import { FaBackward } from "react-icons/fa";


function Profile() {
  const { id } = useParams(); // optional
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = id ? await getUserProfile(id) : await getMyProfile();
      setUser(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="min-h-screen bg-[#f4f6f8]">
      <div className="button absolute right-14 bg-black top-5 p-3 text-center rounded-full border">
        <Link to="/feed"><FaBackward className="text-[13px] text-white" /></Link>
        </div>
      <div>
      <ProfileHeader user={user} refresh={fetchProfile} />
      <ProfilePosts userId={user._id} />
      </div>
    </div>
  );
}

export default Profile
