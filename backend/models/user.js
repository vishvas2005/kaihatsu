const mongoose = require("mongoose")
const { type } = require('os')
const { stringify } = require('querystring')

const userschema = new mongoose.Schema({
    name :{
        type:String,
        required : true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    headline:{
        type:String,
        default :""
    },
    skills:{
        type: [String],
        default :[]
    },
    followers:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
    following:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }],
})


module.exports = mongoose.model("User", userschema);