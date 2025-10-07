const fileFilter = (req,file,cb)=>{

    console.log(file.mimetype,"file type");

    if(!file){
        return cb(new Error("No file provided"),false);
    }
    const allowedMimeTypes = ['image/jpeg','image/png','image/jpg'];
    if(allowedMimeTypes.includes(file.mimetype)){
        cb(null,true);
    }
    else{
        cb(new Error("File format is not supported. Only PNG, JPEG and JPG are allowed"));
    }
};

module.exports = fileFilter;