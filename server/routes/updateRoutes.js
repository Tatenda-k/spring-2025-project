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






const {updateUser, updateArtist, deleteAccount,updateName,updateEmail,updateUserName } = require("../controllers/updateInfoController")
router.patch('/updateUser',updateUser);
router.patch('/updateArtist',updateArtist);
router.delete('/deleteAccount',deleteAccount);
router.patch('/updateEmail',updateEmail);
router.patch('/updateUserName',updateUserName);
router.patch('/updateName',updateName);
module.exports = router;