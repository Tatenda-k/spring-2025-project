const {v4:uuidv4} = require('uuid');
const { PutObjectCommand,DeleteObjectCommand,GetObjectCommand,NoSuchKey,NoSuchBucket,S3ServiceException, S3Client } = require('@aws-sdk/client-s3');
const myS3Client = require('../connections/s3bucket');
const {getSignedUrl} =require('@aws-sdk/s3-request-presigner');
const {BadRequestError,InternalServerError} = require('../errors')
const poolPromise = require('../connections/database'); 
const sql = require('mssql');
require('dotenv').config();

const logger = require('../logger');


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
        logger.log(error.message);
    }

   
}

const getProfileImage = async(req,res)=>{
    //query the link using the req.user.id
    //get the image from the s3 client
    //send it in the req.body
    //remember try catch
    let id = 0;
    let role = '';
    let table = '';
    if(req.user) {
    id =  req.user.id;
    role = req.user.role;
    }
    else {
        id = req.body.id;
        role = req.body.role;
    }

    if(role == 'artist'){
        table = 'project.Artists';
    }
    else{
        table = 'project.Users';
    }
    const pool = await poolPromise;
    let result = [];
    let image = '';
    // console.log(req.body.id,req.body.role,"id");
    try{
        result = await pool.request()
                .input("id",sql.Int,id)
                .query(`SELECT ProfilePicture FROM ${table}
                    WHERE id = @id`);
        }
    catch(error){
        logger.log(error.message);
        // return res.status(500).send('Internal Server Error');
        return ;
    }

    if(result.recordset.length > 0 && result.recordset[0].ProfilePicture ){
        // console.log(result);
        imageLink = result.recordset[0].ProfilePicture
    }
    else{
        // return res.status(500).send('Internal Server Error');
        console.log("no image link");
        return
    }
    req.key = imageLink;

    try{
        // console.log('imagelink',imageLink);

        const image = await  generateImageUrl(imageLink);
        if(image){
            // const imageUrl = URL.createObjectURL(image);
            // const imageUrl = image.transformToString("base64");
            // console.log(image,"image here");
            return {image};
        }

    }
    catch(error){
        logger.log(error.message);
        // return res.status(500).send({error : error.message})
        return
    }
    
        // return res.status(200).send('image deleted');
        return


}

const saveImage = async (req,res) =>{ 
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
        // return res.status(500).send({message:'Internal server error'});
    } 
}

const deleteImage = async (imageKey) =>{
    if(!imageKey){
        console.log('no image key');
        // return res.status(500).send('Internal Server Error');
        throw new BadRequestError('bad request');
    }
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
    // console.log("Error", err);
    logger.log(err.message);
    return res.status(500).send('Internal Server Error');
  }
}

const retrieveImage = async(req,res)=>{
    const id = req.body.id;
    const role =  req.body.role;
    let table = '';
    let image = '';
    if(role == 'artist'){
        table = 'project.Artists';
    }
    else{
        table = 'project.Users';
    }
    const pool = await poolPromise;

    try{
        result = await pool.request()
                .input("id",sql.Int,id)
                .query(`SELECT ProfilePicture FROM ${table}
                    WHERE id = @id`);
        }
    catch(error){
        logger.log(error.message);
        // return res.status(500).send({message:'Internal Server Error'});
    }
    if(result.recordset.length >0){
        const key = result.recordset[0].ProfilePicture;
        const resp = await  generateImageUrl(key);
         if(resp){
            // console.log(resp);
            // const image = resp.link;
            console.log(resp,"resp");
            return {'image': resp};
        // return res.status(200).json({image:base64Image});
         }
        else{
            console.log("error",'no result record');
            // return res.status(500).send({message:'Internal Server Error'});
        }
    }
    else{
        return res.status(200).send();
    }
}



const deleteProfileImage = async (req,res) =>{
   
    let id = 0;
    let role = '';
    let table = '';
    if(req.user) {
    id =  req.user.id;
    role = req.user.role;
    }
    else {
        id = req.body.id;
        role = req.body.role;
    }

    if(role == 'artist'){
        table = 'project.Artists';
    }
    else{
        table = 'project.Users';
    }
    
    console.log('id',id);
    const pool = await poolPromise;
    let result = [];
    let image = '';
    try{
        result = await pool.request()
                .input("id",sql.Int,id)
                .query(`SELECT ProfilePicture FROM ${table}
                    WHERE id = @id`);
        }
    catch(error){
        logger.log(error.message);
        return res.status(500).send('Internal Server Error');
    }

    if(result.recordset.length > 0){
        console.log(result);
        image = result.recordset[0].ProfilePicture;
    }
    else{
        return res.status(500).send('Internal Server Error');
    }
    req.imageKey = image;

    try{

        await deleteImage(image);

    }
    catch(error){
        logger.log(error.message);
        return res.status(500).send({error : error.message})
    }
    
    try{
        result = await pool.request()
                .input("id",sql.Int,id)
                .input("ProfilePicture",sql.NVarChar,null)
                .query(`UPDATE ${table}
                    SET ProfilePicture = @ProfilePicture
                    WHERE id = @id`);
        }
    catch(error){
        logger.log(error.message);
        return res.status(500).send('Internal Server Error');
    }
        return res.status(200).send('image deleted');
}


const uploadProfileImage = async (req,res) =>{

    const file = req.file;    
    // console.log(req.body);
    //const {id} = req.user
    //const role = req.user
    let role = '';
    let profilePicture ='';
    let result = [];
    let table = '';
    if(!req.user){
     role = req.body.role;
    }
    else{
        role = req.user.role;
    }
    
        const {id}  = req.user;  
        try{  
         profilePicture = await saveImage(req,res);
         if(! profilePicture){
            return res.status(400).send({error: "failed to upload image"});
         }
        }
        catch(error){
            return res.status(500).send({error: error.message});

        }
        console.log(profilePicture);
        const pool = await poolPromise;
        if(role === 'artist'){
            table = 'project.Artists';
        }
        else{
            table = 'project.Users';
        }

            try{
                result = await pool.request()
                        .input("id", sql.Int, id)
                        .input("profilePicture", sql.NVarChar, profilePicture)
                        .query(`
                            UPDATE ${table}
                            SET ProfilePicture = @ProfilePicture
                            WHERE id = @id
                        `);     
            }
            catch(error)         
            {
                logger.log(error.message);
                return res.status(500).send('Internal Server Error');
            }
            
        console.log(result);
        if(result.rowsAffected[0] == 0){
            return res.status(500).send('failed to upload image');
        }
        const imageLink = await generateImageUrl(profilePicture);
        return res.status(200).send({url:imageLink});

}

//to delete the gallery, we need the image id, which the client will send us in the req.body, match the id with the client

const uploadToGallery = async(req,res) =>{
    // console.log(req.file,"req.file");
    let id ='';
    if(!req.file){
        return res.status(400).send({message:'no image sent'});
    }
    let artistId = 0;
    if(req.user){
        artistId = req.user.id;
    }
    else{
        artistId = req.body.id;
    }
    const imageLink = await saveImage(req,res);
    if(!imageLink){
    return res.status(500).send({message:'Error uploading photo'});
    }
    // console.log('imageLink',imageLink);
    const query = `
      INSERT INTO project.ArtistGallery (artistId, ImageLink)
      OUTPUT INSERTED.ID 
      VALUES (@artistId, @ImageLink)
    `;
    try{
        const pool = await poolPromise;
        result = await pool.request()
                .input("artistId", sql.Int, artistId)
                .input("ImageLink", sql.NVarChar, imageLink)
                .query(query);   
        id = result.recordset[0].ID;
    }
    catch(error)         
    {
        logger.log(error.message);
        return res.status(500).send('Internal Server Error');
    }
    //id
    const url = await generateImageUrl(imageLink);
    return res.status(200).send({url,id});

}
//use gallery table
//still need to test this
const deleteFromGallery = async(req,res) =>{

    let artistId = 0;
    if(req.role !='user'){
        artistId = req.user.id;
    }
    else{
        artistId = req.body.id;
    }
    const imageId = req.body.id;
        console.log('imageId',imageId,artistId,'artistId');

    const pool = await poolPromise;

    try {
         result = await pool.request()
                .input("id",sql.Int,imageId)
                .input("artistID",sql.Int,artistId)
                .query(`SELECT  ImageLink FROM  project.ArtistGallery
                    WHERE id = @id AND ArtistID = @artistID`);


        if(result.recordset.length <=0){
            return res.status(400).send({message:'image not found'});    
            }
        }
        catch(error){
            logger.log(error.message);
            return res.status(500).send({message:'Internal server error'});

        }
        const imageLink = result.recordset[0].ImageLink;
        console.log(imageLink,"imageLInk");
        try{
        await deleteImage(imageLink);
        }
        catch(error){
            return res.status(500).send({message: "error deleting image"});
        }

    try{
        result = await pool.request()
                .input("id",sql.Int,imageId)
                .input("artistID",sql.Int,artistId)
                .query(`DELETE FROM  project.ArtistGallery
                    WHERE id = @id AND ArtistID = @artistID`);
        }
    catch(error){
        logger.log(error.message);
        return res.status(500).send('Internal Server Error');
    }
    
    return res.status(200).send({message:'Image deleted'});

}


const getGalleryImages = async(req,res)=>{
    console.log('getting gallery images');

    
    const id = req.body.artistId || req.user.id;
    let gallery = []
    console.log('id',id);
    // let id = req.user.id;
   
    try{
    const pool = await poolPromise;

     result = await pool.request()
                        .input("id", sql.Int, id)
                        .query(`SELECT id,ImageLink FROM project.ArtistGallery WHERE ArtistID = @id`);   
    }
    catch(error) {
        logger.log(error.message);
        return res.status(500).send({message:'Internal server error'});
    }        
    if (result.recordset.length > 0) {

       
        
        for(let j = 0; j< result.recordset.length;j++){
            //  console.log(result.recordset[j]);
            console.log('fetching images');
            result.recordset[j].imageLink =  await generateImageUrl(result.recordset[j].ImageLink);
            gallery.push({id : result.recordset[j].id,imageLink : result.recordset[j].imageLink});
        }


    //returns a list of images
    console.log('returned')
    return res.status(200).json({gallery});


    }
    else{
        console.log('no images found');
        return res.status(200).send();
    }
    
            
}




module.exports = {uploadProfileImage, uploadToGallery,deleteFromGallery,deleteProfileImage,retrieveImage,getProfileImage,getGalleryImages};