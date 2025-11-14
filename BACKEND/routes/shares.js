const express = require('express');
const pool = require('../utils/db');
const result = require('../utils/result');
const router = express.Router();

router.post('/share-review', (req, res) => {
    const { review_id, user_id } = req.body;
    const sql = `INSERT INTO shares (review_id, user_id) VALUES (?, ?)`;    
    pool.query(sql, [review_id, user_id], (error, data) => {
        res.send(result.createResult(error, data));
    });
});

router.get('/share-with-me', (req, res) => {
    const user_id = req.id;   
    const sql = `SELECT review_id FROM reviews r JOIN shares s ON r.id = s.review_id WHERE s.user_id = ?`;
    pool.query(sql, [user_id], (error, data) => {
        res.send(result.createResult(error, data));
    }
    );
});


module.exports = router
