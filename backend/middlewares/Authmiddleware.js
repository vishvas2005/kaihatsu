const jwt = require("jsonwebtoken")
const User = require("../models/user")
const Blacklist = require('../models/blacklist')
const protect = async (req , res , next)=>{
    console.log("👉 AUTH HEADER:", req.headers.authorization);
   let token;
   if(req.headers.authorization && req.headers.authorization.startsWith("Bearer ")){
    try{
        token = req.headers.authorization.split(" ")[1];
        console.log("👉 TOKEN:", token);

        const isBlacklisted = await Blacklist.findOne({ token });
            if (isBlacklisted) {
                return res.status(401).json({ message: "Token is no longer valid (logged out)" });
            }
            
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        console.log("👉 DECODED:", decoded);
        req.user = await User.findById(decoded.id).select("-password");
        console.log("👉 USER:", req.user);
        next();
       }catch (err){
        console.log("❌ JWT ERROR:", err.message);
        res.status(401).json({message:"invalid token"});
       }
   }
   if(!token){
    console.log("❌ TOKEN NOT FOUND");
    return res.status(401).json({message:"not authorized , no token"});
   }
   
};

module.exports = protect;