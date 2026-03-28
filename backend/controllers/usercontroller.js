const express = require('express')
const User = require("../models/user")

exports.getmyprofile = async (req , res, next) =>{
    try {
       const user = await User.findById(req.user.id)
       .select("-password")
       .populate("followers" , "name")
       .populate("following" , "name")

       res.status(200).json(user);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
}

exports.followuser = async(req , res) =>{
  try{
  const usertofollow = await User.findById(req.params.id);
  const currentuser = await User.findById(req.user._id);

  if(!usertofollow){
    return res.status(404).json({message:"usser not found"});
  }

  if(req.params.id.toString() == req.user._id.toString()){
    return res.status(400).json({message:"You cannot follow yourself"})
  }

  if(currentuser.following.includes(req.params.id)){
    return res.status(400).json({ message: "Already following this user" });
  }

  currentuser.following.push(req.params.id)
  usertofollow.followers.push(req.user._id)

  await currentuser.save()
  await usertofollow.save()

  res.status(200).json({
    message:"user sucesfully followed",
  })
  }catch(err){
  return res.status(500).json({error : err.message})
  }
}

exports.unfollowuser = async(req , res) =>{
  try{
  const usertounfollow = await User.findById(req.params.id)
  const currentuser = await User.findById(req.user._id)

  if(!usertounfollow){
    return res.status(404).json({message:"user not found"})
  }

  currentuser.following = currentuser.following.filter(
    (id)=>id.toString() !== req.params.id
  );

  usertounfollow.followers = usertounfollow.following.filter(
    (id)=>id.toString() !== req.user._id.toString()
  )
  await currentuser.save();
  await usertounfollow.save();
  res.status(200).json({
    message: "user unfollow sucessfully"
  })
  }catch(err){
  return res.status(500).json({error:err.message})
  }
}
