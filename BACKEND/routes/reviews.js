const express = require('express')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()


router.post('/create-review', (req, res) => {
    const {movie_id, review, rating } = req.body

    const sql = `INSERT INTO reviews (movie_id, review, rating) VALUES (?, ?, ?)`

    pool.query(sql, [movie_id, review,rating], (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.post('/update-review', (req, res) => {
    const { id, movie_id, review, rating } = req.body;
    const user_id = req.id;   
    if (!id || !movie_id || !review || !rating) {
        return res.send(result.createResult("All fields are required"));
    }
    if (rating < 1 || rating > 5) {
        return res.send(result.createResult("Rating must be between 1 and 5"));
    }
    const checkReview = `SELECT * FROM reviews WHERE id = ? AND user_id = ?`;
    pool.query(checkReview, [id, user_id], (err, reviewData) => {
        if (err) {
            return res.send(result.createResult(err));
        }
        if (reviewData.length === 0) {
            return res.send(result.createResult("You can only update your own review"));
        }
            const sql = `UPDATE reviews SET movie_id = ?, review = ?, rating = ? WHERE id = ?`;
            pool.query(sql, [movie_id, review, rating, id], (error, data) => {
                return res.send(result.createResult(error, data));
            });
        });
    });




router.get('/display-reviews', (req, res) => {
    const sql = `SELECT * FROM reviews`
    try{
        pool.query(sql, (error, data) => {
        res.send(result.createResult(error, data))
    })
    }
    catch(error){
        res.send(result.createResult(error))
    }
})

router.get('/display-myreviews', (req, res) => {
    const user_id = req.id;   
    const sql = `SELECT * FROM reviews WHERE user_id = ?`;
    pool.query(sql, [user_id], (error, data) => {
        res.send(result.createResult(error, data));
    });
});




router.delete('/delete-review/:id', (req, res) => {
    const review_id = req.params.id;   
    const user_id = req.id;            
    const checkReview = `SELECT * FROM reviews WHERE id = ? AND user_id = ?`;
    pool.query(checkReview, [review_id, user_id], (err, rows) => {
        if (err) {
            return res.send(result.createResult(err));
        }
        if (rows.length === 0) {
            return res.send(result.createResult("You cannot delete this review"));
        }
        const deleteShares = `DELETE FROM shares WHERE review_id = ?`;
        pool.query(deleteShares, [review_id], (err1) => {
            if (err1) {
                return res.send(result.createResult(err1));
            }
            const deleteReview = `DELETE FROM reviews WHERE id = ?`;
            pool.query(deleteReview, [review_id], (err2, data) => {
                return res.send(result.createResult(err2, "Review deleted and shares removed"));
            });
        });
    });
});


module.exports = router