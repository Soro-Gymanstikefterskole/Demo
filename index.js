// ============================================
// CHAT-SERVER – RØR IKKE DENNE FIL
// Al database og socket-logik er sat op her.
// Du skal kun arbejde i public/index.html
// ============================================

const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const { Pool } = require('pg')

const app = express()
const server = http.createServer(app)
const io = new Server(server)

// Port hentes automatisk fra Coolify – du skal ikke ændre dette
const PORT = process.env.PORT || 3000

// Database hentes automatisk fra Coolify – du skal ikke ændre dette
const db = new Pool({
  connectionString: process.env.DATABASE_URL
})

// Opretter besked-tabellen i databasen hvis den ikke findes
async function initDB() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      username TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `)
  console.log('✅ Database klar')
}

// Server de statiske filer fra public/-mappen (din index.html)
app.use(express.static('public'))

// ============================================
// SOCKET.IO EVENTS – hvad der sker i realtid
// ============================================
io.on('connection', async (socket) => {
  console.log('👤 Bruger forbundet')

  // Send de seneste 50 beskeder til den nye bruger
  const result = await db.query(`
    SELECT * FROM messages 
    ORDER BY created_at DESC 
    LIMIT 50
  `)
  socket.emit('historik', result.rows.reverse())

  // Når en bruger sender en besked:
  // - Gem den i databasen
  // - Send den til ALLE forbundne brugere
  socket.on('besked', async (data) => {
    const { username, message } = data
    if (!username?.trim() || !message?.trim()) return

    const saved = await db.query(
      'INSERT INTO messages (username, message) VALUES ($1, $2) RETURNING *',
      [username.trim(), message.trim()]
    )

    io.emit('besked', saved.rows[0])
  })

  socket.on('disconnect', () => {
    console.log('👤 Bruger frakoblet')
  })
})

// Start serveren
initDB().then(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Chat-server kører på port ${PORT}`)
  })
})
