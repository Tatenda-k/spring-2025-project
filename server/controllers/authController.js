const {StatusCodes } = require('http-status-codes')
const poolPromise = require('../connections/database'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sql = require('mssql');
const { getProfileImage} = require('./imagesController');
const { CustomAPIError,NotFoundError,BadRequestError } = require('../errors');
const logger = require('../logger');


const register = async (req,res) =>{
    const {email,name, username, password,role } = req.body
    let table = '';
    let id = 0;

    if(!email || !password  ){
        return res.status(409).json({message: 'Please provide all fields'})
    }  
    if(role === 'user' ){
        table = 'project.Users';
    }
    else{
        table = 'project.Artists';
    }  
    console.log('registering')
    try {
    // Get the connection pool from the existing connection
    const pool = await poolPromise;

    //check for duplicate emails and usernames
    const emailCheck = await pool.request()
    .input('Email', sql.NVarChar, email)
    .query(`SELECT * FROM ${table} WHERE email = @Email AND DELETED = 0`);
    if(emailCheck.recordset?.length > 0){
        return res.status(409).json({ message: 'An account with this email already exists. Try logging in or use a different email.' });
    }
    if(role === 'user'){
    const usernameCheck = await pool.request()
    .input('Username', sql.NVarChar, username)
    .query(`SELECT * FROM ${table} WHERE username = @Username AND DELETED = 0`);
    if(usernameCheck.recordset?.length > 0){
        return res.status(409).json({ message: 'An account with this username already exists. Try logging in or use a different username.' });
    }
    }
 else{
      const nameCheck = await pool.request()
    .input('name', sql.NVarChar, name)
    .query(`SELECT * FROM ${table} WHERE name = @name AND DELETED = 0`);
    if(nameCheck.recordset?.length > 0){
        return res.status(409).json({ message: 'An account with this name already exists. Try logging in or use a different username.' });
    }


 }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const query = `
      INSERT INTO ${table} (email, username,password,name)
       OUTPUT INSERTED.ID
      VALUES (@Email, @Username, @hashedPassword,@name)
    `;

    const result = await pool.request()
      .input('Email', sql.NVarChar, email)
      .input('Username', sql.NVarChar, username)
      .input('hashedPassword', sql.NVarChar, hashedPassword)
      .input('name',sql.NVarChar,name)
      .query(query);
        id = result.recordset[0].ID; // Get the inserted ID


    } catch (err) {
        logger.error(err.message || err);
    return res.status(500).send('Internal Server Error');
    }



    token =  jwt.sign(
        {id: id,role:role},
        process.env.JWT_SECRET,
        {
            expiresIn : `${process.env.JWT_LIFETIME}`,
        }
    )

    res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'Strict' });

    res.status(StatusCodes.OK).json({
        user:{
            email : email,
            username : username, 
            name : name, 
            role,
            
        }
    })
}

const login = async (req,res) =>{
    console.log('entering login method')

    let {email,password,role,username} = req.body

    if(!email ||!password){
        return res.status(400).json({ message: 'Please provide email and password' });
    }
    if(!role){
        console.log('role not provided');
        return res.status(400).json({ message: 'Invalid credentials' });
    }
    // let ID, Username, Email = ''
    let hashedPassword = '';
    let result = [];
    let id = '';
    let user = null;
    let table = '';
     const pool = await poolPromise;
    if(role === 'user' ){
        table = 'project.Users';
    }
    else{
        table = 'project.Artists';
    }

    try{
   
      result = await pool.request()
    .input('Email', sql.NVarChar, email)        
    .query(`SELECT * FROM ${table} WHERE email = @Email AND DELETED = 0`);

        if (result.recordset?.length <= 0) {
            console.log(email,'email not found');
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        console.log('finished checking ')
        user = result.recordset[0]; // First row
       
        hashedPassword = user.Password;
       
    const validPassword = await bcrypt.compare(password, hashedPassword);
    if(!validPassword){
        console.log('password does not match');
        return res.status(401).json({ message: 'Invalid credentials' });

    }
     id = user.ID;
   
    token =  jwt.sign(
        {id: id,role:role},
        process.env.JWT_SECRET,
        {
            expiresIn : `${process.env.JWT_LIFETIME}`,
        }
    )
}
catch(err){
    console.log(err,'error in login method');
     return res.status(500).json({message:'Internal Server Error'});
    }   
    // console.log(user);
    const { City, Country,location, State,Biography,Name,Username} = user;
     let image = '';
    req.body.id = id;
    //check that the user has a profile image;
    const response = await getProfileImage(req,res);
    if(response){
        // imageUrl = 
        image =    response.image;
        // image =   URL.createObjectURL (image);

        // console.log(image,"image");      
    }
   
    res.cookie('token', token, { httpOnly: true, sameSite: 'Strict' });

    res.status(StatusCodes.OK).json({
        user:{
            email,
            username:Username,
            city:City,
            name:Name,
            country:Country,
            state:State,
            id:id,
            biography:Biography,
            token,
            role,
            location,
            image:image,
        }
    })
}

const logout = async (req,res) =>{
    console.log('inside logout method');
  const authHeader = req.headers.authorization;

  try{
  if (authHeader) {
    const token = authHeader.split(' ')[1];
  }
  }
  catch(err){   
    logger.log('error', err.message || err);
        res.status(500).send('Internal Server Error');
    }
    res.cookie('token', 'logout',{
        httpOnly: true,
        expires : new Date(Date.now() + 1000)
    })
    console.log('loggint out user')
    res.status(StatusCodes.OK).json({msg: 'userlogged out!'})
}

const verify = async(req,res)=>{
    //send email to req.body.email
    //send the user a link to the loginpage
}

const deleteUser = async(req,res)=>{
        
    const userId = req.user.id;
    const role = req.user.role;
            if(!role){
                console.log('role not provided');
                return res.status(401).json({ message: 'Invalid credentials' });
            }
            const pool = await poolPromise;
            if(role === 'user' ){
                table = 'project.Users';
            }
            else{
                table = 'project.Artists';
                const result = await pool.request()
                .input('userId', sql.Int, userId)
                .query(`SELECT * FROM project.Event WHERE ArtistID = @userId AND DELETED = 0`);
                if(result.recordset?.length > 0){
                    return res.status(409).json({ message: 'You cannot delete your account while you have events. Please delete your events first.' });
                }
            }


        

            const result = await pool.request()
            .input('userId', sql.Int, userId)
            .query(`UPDATE ${table}  SET Deleted = 1 WHERE ID = @userId`);

            if(result.rowsAffected[0] === 0){
                return res.status(404).json({ message: 'User not found' });
            }
            return res.status(200).json({ message: 'User deleted successfully' });

}




module.exports = {
    register,
    login,
    logout,
    deleteUser,
}