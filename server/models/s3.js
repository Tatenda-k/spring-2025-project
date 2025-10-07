const {v4:uuidv4} = require('uuid');
const { PutObjectCommand,DeleteObjectCommand,GetObjectCommand,NoSuchKey,NoSuchBucket,S3ServiceException, S3Client } = require('@aws-sdk/client-s3');
const myS3Client = require('../connections/s3bucket');
const {getSignedUrl} =require('@aws-sdk/s3-request-presigner');
const {createInternalServerError,createBadRequestError,BadRequestError,InternalServerError,createCustomError} = require('../errors');
const logger = require('../logger');

require('dotenv').config();

const generateImageUrl = async(fileKey)=>{
    const command = new GetObjectCommand({
                Bucket: process.env.BUCKET_NAME,
                Key:fileKey
    });
    try {
    const url = await getSignedUrl(myS3Client,command,{expiresIn: 3600});
        return url;

        }
    catch(error){
        console.log(error);
    }

   
}


const deleteImage = async (imageKey) =>{
    
    let fileKey = imageKey;
    const bucketParams = {
                Bucket: process.env.BUCKET_NAME,
                Key: fileKey,
            };
     try {
    const data = await myS3Client.send(new DeleteObjectCommand(bucketParams));
    console.log("Success. Object deleted.", data);
    //return data; // For unit tests.
    } catch (err) {
    logger.error("Error", err);
    return res.status(500).send('Internal Server Error');
  }
}

const saveImage = async (req,res,next) =>{ 
      if (!req.file) {
        return null;
    }
        const file = req.file;
        // console.log(req.file);
        // const user = req.body.id;
        //const rol = req.role
        try {
            const fileKey = `${uuidv4()}-${Date.now()}`;
            console.log(fileKey,"fileKey");

            const params = {
                Bucket: process.env.BUCKET_NAME,
                Key: fileKey,
                Body: file.buffer,
                ContentType: file.mimetype,
            };

        await myS3Client.send(new PutObjectCommand(params));

        const imageprofilePicture = `${fileKey}`;

        return  imageprofilePicture ;
    } catch (error) {
        console.error('S3 Upload Error:', error);
       return error;
    } 
}


module.exports = {saveImage, deleteImage,generateImageUrl}