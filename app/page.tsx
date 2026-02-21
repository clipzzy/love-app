"use client"

import { useState, useEffect } from "react"
import { supabase } from "../lib/supabase"

interface Message {
  id: string
  content: string
}

export default function Home() {
  const [message, setMessage] = useState<string>("")
  const [messages, setMessages] = useState<Message[]>([])
  const [testing, setTesting] = useState<boolean>(true)

  // Send message
  async function sendMessage() {
    if (!message) return

    const { data, error } = await supabase.from("messages").insert([
      {
        content: message,
        deliver_at: new Date(Date.now() + (testing ? 10 * 1000 : 60 * 60 * 1000)).toISOString(),
        created_at: new Date().toISOString()
      }
    ])

    if (error) console.error("Insert error:", error)
    setMessage("")
  }

  // Fetch unlocked messages
  async function fetchMessages() {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .lte("deliver_at", new Date().toISOString())
      .order("created_at", { ascending: false })

    if (error) console.error("Fetch error:", error)

    console.log("Fetched messages:", data)
    setMessages(data || [])
  }

  useEffect(() => {
    fetchMessages() // ✅ call immediately on mount

    const interval = setInterval(fetchMessages, 5000) // refresh every 5 seconds
    return () => clearInterval(interval) // cleanup on unmount
  }, [])

  return (
    <div style={{ padding: 40, fontFamily: "Arial, sans-serif" }}>
      <h1>💌 Najin Diary</h1>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Write something romantic..."
        style={{ width: 300, padding: 5 }}
      />
      <button onClick={sendMessage} style={{ marginLeft: 10, padding: 5 }}>
        Send
      </button>

      <div style={{ marginTop: 20 }}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              marginBottom: 10,
              padding: 10,
              border: "1px solid #ccc",
              borderRadius: 5,
              background: "#fff5f5",
            }}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <label>
          <input
            type="checkbox"
            checked={testing}
            onChange={(e) => setTesting(e.target.checked)}
          />
          Testing mode (10 sec unlock)
        </label>
      </div>
    </div>
  )
}