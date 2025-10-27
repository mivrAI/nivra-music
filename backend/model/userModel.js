// import mongoose
const mongoose = require('mongoose');

// user schema
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    profile:{
        type:String,
    }
})

const users = mongoose.model("users",userSchema);
module.exports = users;