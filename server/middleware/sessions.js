const jwt = require('jsonwebtoken');
const logger = require('../logger')
function session(req,res,next){
 
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:'Unauthorized, Login to continue'});
    }
    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        
        next();
    }
    catch(err){
        if(err instanceof jwt.TokenExpiredError){
            return res.status(401).json({message:'session expired, please login' });
        }
        return res.status(200).json({message:'user already logged out'});
        logger.error(err);
        return res.status(401).json({message:'session expired, please login' });

    }
}





module.exports = session;

















//token refreshing and 