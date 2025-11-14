const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const pool = require('../utils/db');
const config = require('../utils/config');
const result = require('../utils/result');

const router = express.Router();

router.post('/signup', async (req, res) => {
    const { first_name , last_name, email, password, mobile, birth} = req.body
    const sql = `INSERT INTO USERS (first_name, last_name, email, password, mobile, birth) VALUES (?, ?, ?, ?, ?, ?)`
    try{
        const hashedPassword = await bcrypt.hash(password, config.saltRounds)
        pool.query(sql, [first_name, last_name, email, hashedPassword, mobile, birth], (error, data) => {
            res.send(result.createResult(error, data))
        })
    }
    catch(error){
        res.send(result.createResult(error))
    }
})

router.post('/signin', (req,res) => {
    const { email, password } = req.body
    const sql = `SELECT * FROM users WHERE email = ?`
    pool.query(sql, [email], async (error, data) => {
        if (data != '') {
            const dbUser = data[0]
            const userValid = await bcrypt.compare(password, dbUser.password)
            if (userValid) {
                const payload = {
                    id: dbUser.id,
                }

                const token = jwt.sign(payload, config.secret) 
                const user = {
                    token: token,
                    name: dbUser.first_name,
                    email: dbUser.email,
                }
                res.send(result.createResult(error, user))
            }
            else
                res.send(result.createResult('Invalid password'))
        }
        else 
            res.send(result.createResult('Invalid email'))
        })
})

router.post('/update-profile', (req, res) => {
    const { first_name , last_name, email, password, mobile, birth} = req.body
    const id  = req.id
    const sql = `UPDATE users SET first_name = ?, last_name = ?, email = ?, password = ?, mobile = ?, birth = ? WHERE id = ?`
    try {
        pool.query(sql, [first_name, last_name, email, password, mobile, birth, id], (error, data) => {
            res.send(result.createResult(error, data))})
    }
    catch (error) {
        res.send(result.createResult(error))
    } 
} ) 

router.post('/change-password', (req, res) => {
    const { email, old_password, new_password } = req.body;
    if (!email || !old_password || !new_password) {
        return res.send(result.createResult('All fields are required'));
    }
    const sql = `SELECT * FROM users WHERE email = ?`;
    pool.query(sql, [email], async (error, data) => {
        if (error) {
            return res.send(result.createResult(error));
        }
        if (data.length === 0) {
            return res.send(result.createResult('Invalid email'));
        }
        const dbUser = data[0];
        const isValid = await bcrypt.compare(old_password, dbUser.password);
        if (!isValid) {
            return res.send(result.createResult('Old password is incorrect'));
        }
        const hashed = await bcrypt.hash(new_password, 10);
        const updateSql = `UPDATE users SET password = ? WHERE id = ?`;

        pool.query(updateSql, [hashed, dbUser.id], (err, updateResult) => {
            if (err) {
                return res.send(result.createResult(err));
            }
            return res.send(result.createResult(null, "Password updated successfully"));
        });
    });
});

    
router.delete('/delete', (req, res) => {
    const  id  = req.id
    const sql = `DELETE FROM users WHERE id = ?`
    pool.query(sql, [id], (error, data) => res.send(result.createResult(error, data)))
})

router.post('/logout', (req, res) => {
    res.send(result.createResult(null, "Logged out successfully"));
});




module.exports = router