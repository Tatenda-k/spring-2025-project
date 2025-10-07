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






const {uploadProfileImage,uploadToGallery,deleteFromGallery,deleteProfileImage,retrieveImage,getGalleryImages } = require("../controllers/imagesController")

router.put('/uploadGallery',upload.single('image'),uploadToGallery);
router.delete('/deleteGallery',deleteFromGallery);
router.patch('/profilePicture',upload.single('image'),uploadProfileImage);
router.delete('/deleteProfileImage',deleteProfileImage);
router.get('/profilePicture',retrieveImage);
router.post('/getGallery',getGalleryImages);

module.exports = router;