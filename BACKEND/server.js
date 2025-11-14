const express = require('express')
const cors = require('cors')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const myAuth = require('./utils/auth')
const userRouter = require('./routes/user')
const moviesRouter = require('./routes/movies')
const reviewRouter = require('./routes/reviews')


const app = express()

app.use(cors())
app.use(express.json())
app.use(myAuth)
app.use('/user', userRouter)
app.use('/movies', moviesRouter)
app.use('/reviews', reviewRouter)

app.listen(4002,  'localhost', () => {
    console.log('Server is running on port 4002')
})

