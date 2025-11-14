const express = require('express')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()

router.post('/insert-movies', async (req, res) => {
    const { title,releas} = req.body
    const sql = `INSERT INTO movies (title,releas) VALUES (?, ?)`
    try{
        
        pool.query(sql, [title,releas], (error, data) => {
            res.send(result.createResult(error, data))
        })
    }
    catch(error){
        res.send(result.createResult(error))
    }
})
router.get('/display-movies', (req, res) => {
    const sql = `SELECT * FROM movies`
    try{
        pool.query(sql, (error, data) => {
        res.send(result.createResult(error, data))
    })
    }
    catch(error){
        res.send(result.createResult(error))
    }       
    
})

module.exports = router