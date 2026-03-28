const express = require('express')
const Post = require('../models/post');
const post = require('../models/post');
const User = require('../models/user')

exports.createpost = async(req , res)=>{
 try{
    const {content} = req.body;

    if(!content){
        return res.status(401).json({message:"content required"});
    }

    const post = await Post.create({
        user: req.user._id,
        content
    })
    res.status(201).json({
        messgae:"post posted succesfully",
        post,
    })
 }catch(err){
    return res.status(500).json({error : err.message})
 }
}

exports.likepost = async (req , res) =>{
   try{
     const post = await Post.findById(req.params.id);
     if(!post){return res.status(404).json({message : "post not found"})}

     if(post.likes.includes(req.user._id)){
      return res.status(404).json({message : "post already liked"});
     }
     post.likes.push(req.user._id)
     await post.save();

     res.json({
      message:"post liked",
      likescount : post.likes.length
     })
   }catch(err){
     return res.status(500).json({error : err.message})
   }
}

exports.unlikepost = async(req , res) =>{
   try{
    const post = await Post.findById(req.params.id);
    if(!post){
      return res.status(404).json({message :"post not found"});
    }
    post.likes = post.likes.filter(
      id => id.toString() !== req.user._id.toString()
   );

    await post.save();
    res.json({
      message:"post inliked",
      likescount : post.likes.length
    })
   }catch(err){
   return res.status(500).json({error : err.message})
   }
}

exports.comment = async(req , res) =>{
  try{
   const {text} = req.body;
   if(!text){return res.status(401).json({message :"required text for comment"})}
   
   const post = await Post.findById(req.params.id);
   if(!post){return res.status(401).json({message:"post not found"})}

   post.comments.push({
      user : req.user._id,
      text,
   })
   await post.save();
   res.status(200).json({
      message:"comment sucessfully posted",
      comments : post.comments
   })
  }catch(err){
   return res.status(500).json({error:err.message})
  }
}

exports.deletecomment = async(req ,res) =>{
   try{
      const {postId , commentId} = req.params;
      const post = await Post.findById(postId);
      if(!postId){
         return res.status(404).json({message:"post not found"});
      }
      const comment = post.comments.find(
         c =>c._id.toString() === commentId
      );

      if(!comment) return res.status(401).json({message : "comment not found"})

         if(comment.user.toString() !== req.user._id.toString() ){
            return res.status(401).json({message : "Not authorized for delete comment"});
         }

         post.comments = post.comments.filter(
            c => c._id.toString() !== commentId
         )
        await post.save();

        res.json({message:"comment deleted succesfully"})

   }catch(err){
       return res.status(500).json({error : err.message})
   }
}

exports.deletepost = async (req , res) => {
   try{
      const post = await Post.findById(req.params.id)
      if(!post) return res.status(401).json({message : "post not found"});

      if(post.user.toString() != req.user._id.toString()){
      return res.status(401).json({message : "Not authorized to delete this post"})
      }

      await post.deleteOne();

      res.json({message:"post delete suceessfully"})
   }catch(err){
    return res.status(500).json({error : err.message})
   }
}

exports.getfeed = async(req , res) =>{
 try{
    const posts = await Post.find()
    .populate("user","name email")
    .populate("comment.user","name email")
    .sort({createdAt: -1});
    
    res.status(200).json(posts);
 }catch(err){
    return res.status(500).json({error : err.message})
 } 
}

exports.smartfeed = async(req , res) =>{
  try{
   const user = await User.findById(req.user._id);

   //check own 
  const userIds = [...user.following , req.user._id];
  
  const posts = await Post.find({
   user : {$in: userIds},
  })
  .populate("user" , "name email")
  .populate("comments.user" , "name email")
  .sort({createdAt : -1})

  res.status(200).json(posts);
  }catch(err){
  return res.status(500).json({error : err.message})
  } 
}

exports.getUserPosts = async (req, res) => {
   try {
     const posts = await Post.find({ user: req.params.id })
       .populate("user", "name email")
       .sort({ createdAt: -1 });
 
     res.json(posts);
   } catch (err) {
     res.status(500).json({ message: err.message });
   }
 };
 