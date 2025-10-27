// import mongoose
const mongoose = require('mongoose');

connectionString = process.env.DATABASE;

// function to connect to database
mongoose.connect(connectionString).then(()=>{
    console.log("Connected to database");
}).catch((err)=>{
    console.log("Error connecting to database", err);
})