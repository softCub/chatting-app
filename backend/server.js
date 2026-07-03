const express = require('express');
const app = express();
const server = require('http').createServer(app);
const io = require('socket.io')(server)

io.on('connection',(socket)=>{
    console.log('a user connected with id',socket.id);
})

server.listen(8080,()=>console.log('Server is running on port 8080'));
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("hi");
})
app.post('/p',(req,res)=>{
     const data =req.body;
    return res.json(data);
})