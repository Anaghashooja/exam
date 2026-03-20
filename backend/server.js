const express = require('express')
const mongoose = require('mongoose')    
const app = express()
const cors=require('cors')
require('dotenv').config()      
const port = process.env.PORT || 5000

app.use(cors())
app.use(express.json())
app.use('/api/todos', require('./routes/todoRoutes')) 
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todoDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('Error connecting to MongoDB:', error)) 
app.listen(port, () => console.log(`Server running on port ${port}`))   