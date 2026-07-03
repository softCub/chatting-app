import { useEffect, useRef, useState } from 'react'
import io from 'socket.io-client'
import './App.css'

const socket = io('http://localhost:8081')

function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function App() {
  const [username, setUsername] = useState('')
  const [joined, setJoined] = useState(false)
  const [messages, setMessages] = useState([])
  const [onlineUsers, setOnlineUsers] = useState([])
  const [draft, setDraft] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    socket.on('message_history', (history) => {
      setMessages(history)
    })

    socket.on('new_message', (message) => {
      setMessages((prev) => [...prev, message])
    })

    socket.on('system_message', (text) => {
      setMessages((prev) => [
        ...prev,
        { id: `system-${Date.now()}`, type: 'system', content: text },
      ])
    })

    socket.on('user_list', (users) => {
      setOnlineUsers(users)
    })

    return () => {
      socket.off('message_history')
      socket.off('new_message')
      socket.off('system_message')
      socket.off('user_list')
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function handleJoin(event) {
    event.preventDefault()
    const name = username.trim()
    if (!name) return

    socket.emit('join', name)
    setJoined(true)
  }

  function handleSend(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    socket.emit('send_message', text)
    setDraft('')
  }

  if (!joined) {
    return (
      <div className="chat-app">
        <div className="join-card">
          <h1>Chat Room</h1>
          <p>Enter a name to join the conversation.</p>
          <form onSubmit={handleJoin}>
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={32}
              autoFocus
            />
            <button type="submit">Join Chat</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-app">
      <div className="chat-layout">
        <aside className="sidebar">
          <h2>Online</h2>
          <ul>
            {onlineUsers.map((user) => (
              <li key={user}>{user}</li>
            ))}
          </ul>
        </aside>

        <section className="chat-panel">
          <header className="chat-header">
            <h1>Chat Room</h1>
            <span>{onlineUsers.length} online</span>
          </header>

          <div className="messages">
            {messages.map((message) =>
              message.type === 'system' ? (
                <div key={message.id} className="message system">
                  {message.content}
                </div>
              ) : (
                <div
                  key={message.id}
                  className={`message ${message.username === username.trim() ? 'own' : ''}`}
                >
                  <div className="message-meta">
                    <strong>{message.username}</strong>
                    <span>{formatTime(message.createdAt)}</span>
                  </div>
                  <p>{message.content}</p>
                </div>
              )
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="composer" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="Type a message..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={500}
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </div>
    </div>
  )
}

export default App
