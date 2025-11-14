const jwt = require('jsonwebtoken');
const config = require('./config');
const result = require('./result');

function myAuth(req, res, next) {

    const allowedUrls = ['/user/signup', '/user/signin', '/user/change-password','/user/update-profile','/user/logout','/movies/display-movies', '/user/update-profile', '/movies/insert-movies' , '/reviews/create-review', '/reviews/update-review', '/reviews/display-reviews', '/reviews/display-myreviews'];
    if (allowedUrls.includes(req.url)) {
        return next()
    }

    
    const bearerToken = req.headers.authorization

    if (!bearerToken) {
        return res.send(result.createResult('No token provided'))
    }

    const token = bearerToken.split(' ')[1]

    try {
        const payload = jwt.verify(token, config.secret)
        req.id = payload.id   
        next()
    }
    catch (error) {
        return res.send(result.createResult('Invalid token'))
    }
}

module.exports = myAuth;
