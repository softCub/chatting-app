import { useState } from 'react'
import './App.css'
import React from 'react'
import io from 'socket.io-client';
const socket = io('http://localhost:8081')

function message(){
  console.log('yea');
socket.send("send_message");
}

function App() {
  return (
    <div>
      <input type="text" placeholder='Enter your name' />
      <button onClick={message}>Send</button>
    </div>
  )
}

export default App