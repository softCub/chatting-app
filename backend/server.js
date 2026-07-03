const express = require('express');
const app = express();
const server = require('http').createServer(app);
const {Server} = require('socket.io');
const cors = require('cors');

app.use(cors());
app.use(express.json());

const io = new Server(server,{cors:{
    origin:"http://localhost:5173",
    methods:["GET","POST"]
}});
server.listen(8081,()=>console.log('Server is running on port 8080'));



io.on("connection",(socket)=>{
    console.log('a user connected with id',socket.id);
    socket.on("message",message=>console.log(message));
})











app.get('/',(req,res)=>{
    res.send("hi");
})
app.post('/p',(req,res)=>{
     const data =req.body;
    return res.json(data);
})