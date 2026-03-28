const User = require('../models/user')
const Blacklist = require('../models/user')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
exports.registeruser = async(req , res)=>{
    try{
      const  {email , name , password} = req.body;

      if(!email || !name || !password){
        return res.status(400).json({message:"all field required"});
      }

      const userExists = await User.findOne({email});
      if(userExists){
        return res.status(400).json({messsage:"user exist already"});
      }
      const hashedpassword = await bcrypt.hash(password , 10)
      const user = await User.create({
        name,
        email,
        password : hashedpassword,
      });
      res.status(201).json({
        message:"user created succesfully",
        user:{
            id : user._id,
            name : user.name,
            email:user.email,
        }
      })
    }catch(err){
     return res.status(500).json({error :err.message})
    }
}

exports.loginuser = async(req , res) =>{
    try{
        const {email , password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"email and password required"});
        }

        const user = await User.findOne({email});
            if(!user){
                return res.status(400).json({message:"invalid credentials"});
            }
        
        const isMatch = await bcrypt.compare(password , user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid credentials"});
        } 

        const token = jwt.sign(
            {id : user._id},
            process.env.JWT_SECRET,
            {expiresIn : "7d"}
        )
        
        return res.status(200).json({
            message:"user login successfully",
            token,
            user :{
                id : user._id,
                name:user.name,
                email:user.email,
                password:user.password

            }
        })
    }catch(err){
       return res.status(500).json({error: err.message})
    }
}

exports.logoutuser = async(req , res) =>{
   try{
   const token = req.headers.authorization.split(" ")[1];
   await Blacklist.create({token});

   res.status(200).json({message:"logged out sucessfully"})
   }catch(err){
   return res.status(500).json({error : err.message});
   }
}
