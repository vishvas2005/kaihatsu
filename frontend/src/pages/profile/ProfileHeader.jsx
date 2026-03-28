import React from "react";
import { followUser, unfollowUser} from "../../Api/User.api";

function ProfileHeader({ user, refresh }) {
  const loggedId = JSON.parse(
    atob(localStorage.getItem("token").split(".")[1])
  ).id;

  const isMe = loggedId === user._id;
  const isFollowing = user.followers.includes(loggedId);

  const handleFollow = async () => {
    isFollowing
      ? await unfollowUser(user._id)
      : await followUser(user._id);
    refresh();
  };

  return (
    <div className="bg-white p-12 shadow-sm">
      <div className="flex items-center gap-6">
        <div className="h-24 w-24 rounded-full bg-gray-300" />

        <div className="flex-1">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>

          <div className="flex gap-6 mt-3 text-sm">
            <p><b>{user.followers.length}</b> Followers</p>
            <p><b>{user.following.length}</b> Following</p>
          </div>
        </div>

        {!isMe && (
          <button
            onClick={handleFollow}
            className="bg-blue-500 px-6 py-2 text-white rounded-full"
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}

        {isMe && (
          <button className="border px-6 py-2 rounded-full">
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}

export default ProfileHeader;

