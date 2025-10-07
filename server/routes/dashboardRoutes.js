const express = require('express')
const router = express.Router()
const rateLimiter = require('express-rate-limit')
fileFilter = require('../middleware/fileFilter');
multer = require('multer');
const upload = multer({
    fileFilter,
    limits:{fileSize : 5*1024 *1024 *2}
});


const apiLImiter = rateLimiter({
    windowMs : 15*60 * 1000,
    max : 10,
    message: {
        ms: 'Too many requests from this IP, please try again after 15 minutes'
    }
})
//install express-rate-limit
//add apiLimiter






const {getEvents,getArtists,getArtist,getArtistEvents,filterEvents,getUserEvents,
    isFollowing,unFollowArtist,FollowArtist,getNotifications,getUserArtists } = require("../controllers/dashboardController");
router.get('/getEvents',getEvents);
router.get('/getArtists',getArtists);
router.get('/artistEvent/:eventId',getArtist);
router.post('/artistEvents',getArtistEvents);
router.post('/filterEvents',filterEvents);
router.post('/follow/:artistId',FollowArtist);
router.post('/unfollow/:artistId',unFollowArtist);
router.post('/following/:artistId',isFollowing);
router.get('/notifications',getNotifications);
router.post('/userEvents',getUserEvents);
router.post('/userArtists',getUserArtists);






module.exports = router;