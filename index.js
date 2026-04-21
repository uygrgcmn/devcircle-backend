const express = require('express')
const app = express()

const PORT = process.env.PORT || 3000

// Middleware
app.use(express.json())

//Veritabanı bağlantısı
require('./src/config/db')

// Routes
const authRoutes = require('./src/routes/auth.routes')
app.use('/api/auth', authRoutes)

const usersRoutes = require('./src/routes/users.routes')
app.use('/api/users', usersRoutes)

const postsRoutes = require('./src/routes/posts.routes')
app.use('/api/posts', postsRoutes)


app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor`)
})