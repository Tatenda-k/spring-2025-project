const express = require('express')
const router = express.Router()
const rateLimiter = require('express-rate-limit')


const apiLImiter = rateLimiter({
    windowMs : 15*60 * 1000,
    max : 10,
    message: {
        ms: 'Too many requests from this IP, please try again after 15 minutes'
    }
})
//install express-rate-limit
//add apiLimiter



const {verifyTicket,useTicket } = require("../controllers/ticketController")
router.get('/validate',verifyTicket);
router.get('/use/:ticketId', useTicket);


module.exports = router;