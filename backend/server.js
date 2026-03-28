const Authroutes = require('./routes/Authroutes')
const userrouter = require('../backend/routes/Usersroutes')
const postrouter = require('../backend/routes/postroutes')
const connectdb = require('./config/db')
const express = require('express')
const dotenv = require('dotenv')
dotenv.config();
connectdb();
const cors = require('cors')
const app = express()
app.use(cors());
app.use(express.json());

app.get('/' , (req , res)=>{
    res.send("ruuning properly");
})
app.use('/api/auth' , Authroutes);
app.use('/api/users' ,userrouter );
app.use('/api/post' , postrouter);

const PORT = process.nextTick.PORT || 5000;
app.listen(PORT , ()=>{
    console.log("server running properly");
})

