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



const {verifyTicket,getSetupStatus,sendEmail,confirmTicket,createStripeAccount,accountLink, checkAccountStatus,createCustomer,createStripePrice,stripeCheckout,getArtistStripeId,deleteAccount,generateQrCode } = require("../controllers/stripeController");
router.post('/createAccount',createStripeAccount);
router.post('/accountLink',accountLink);
router.get('/checkAccountStatus',checkAccountStatus);
router.post('/createCustomer',createCustomer);
router.post('/createEvent',createStripePrice);
router.post('/getSession',stripeCheckout)
router.get('/getArtitsId',getArtistStripeId)
router.post('/delete',deleteAccount);
router.post('/qrCode',generateQrCode);
router.post('/createTicket/:session_id',confirmTicket);
router.post('/sendEmail',sendEmail);
router.get('/setupComplete',getSetupStatus);



module.exports = router;