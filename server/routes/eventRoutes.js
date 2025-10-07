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






const {createEvent,addEventPoster,getMyEvents,cancelEvent,deleteEventPoster,sendCancellation } = require("../controllers/artistEventController");
router.post('/cancel',sendCancellation);
router.post('/createEvent',createEvent);
router.post('/eventPoster',upload.single('image'),addEventPoster);
router.get('/myEvents',getMyEvents);
router.delete('/cancelEvent',cancelEvent);
router.delete('/deletePoster',deleteEventPoster);


module.exports = router;