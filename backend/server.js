const express = require('express');
const http = require('http');
const app = express();
const server = http.createServer(app);

server.listen(8080,()=>console.log('Server is running on port 8080'));

app.get('/',(req,res)=>{
    res.send("hi");
})
app.post('/p',)