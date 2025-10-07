const {StatusCodes } = require('http-status-codes')
const poolPromise = require('../connections/database'); 
const bcrypt = require('bcryptjs');
const sql = require('mssql');
const { update } = require('./authController');
const s3Client = require('../connections/database');
const logger = require('../logger');

const updateLocation = async(req,res)=>{
    const{id,role} = req.user;
    const {city,country,state} = req.body;
    let result;
    let table;
    if(role == 'user'){
        table = 'project.Users'
    }
    else{
        table = 'project.Artists';
    }
    const pool = await poolPromise;
    try{
        result = await pool.request()
            .input("city", sql.NVarChar, city)
            .input("country", sql.NVarChar, country)
            .input("state", sql.NVarChar, state)
            .input("id", sql.Int, id)
            .query(`
                UPDATE ${table}
                SET City = @city, Country = @country, State = @state
                WHERE ID = @id
            `);}
        catch(error){
            logger.log(error.message)
            res.status(500).send('Internal server error');
            }
        
    
     if(result.rowsAffected[0] >0){
            res.status(StatusCodes.OK);
            }
        else{
            res.status(400).send('Bad request error');
            console.log('user not found');
        }
}

const updateUser = async(req,res)=>{
 
    const{id} = req.user;
    const {city,state,country} = req.body;
        const pool = await poolPromise;
    try{
        result = await pool.request()
            .input("city", sql.NVarChar, city)
            .input("country", sql.NVarChar, country)
            .input("state", sql.NVarChar, state)
            .input("id",sql.Int,id)
            .query(`
                UPDATE project.Users
                SET City = @city, Country = @country, State = @state
                WHERE ID = @id
            `);              
        }
        catch(error){
            logger.log(error.message)
            res.status(500).send('Internal server error');       
        }
        return res.status(200).send();   
}
/*
this updates the artist's information - biography, name, email, city, state, country

 */
const updateArtist = async(req,res)=>{

    //add this back, when we use the middleware
    // const {email,biography,name,city,state,country,id} = req.user;
    const {biography,name,city,state,country} = req.body;
    const {id,role} = req.user;
    if(role != 'artist'){
        return res.status(404).json({message:'unauthorized'});
    }
    console.log(name,city,"name city");
    
    let result;
    const pool = await poolPromise;
    try{
        result = await pool.request()
            .input("city", sql.NVarChar, city)
            .input("country", sql.NVarChar, country)
            .input("state", sql.NVarChar, state)
            .input("id", sql.Int, id)
            .input("biography", sql.NVarChar, biography)
            .query(`
                UPDATE project.Artists
                SET City = @city, Country = @country, State = @state, Biography = @biography
                WHERE id = @id
            `);      
            console.log('finished updating artists');
                     return res.status(200).send(''); 
        
        }
        catch(error){
            console.log(error.message);
            logger.log(error.message)
            return res.status(500).json({message:'Internal server error'});       
        }
    }

const updateArtistGallery = async(req,res)=>{

}

const updateEmail = async(req,res)=>{
    const {email} = req.body;
    const {id,role} = req.user;
    let table;
    if(role == 'user'){
        table = 'project.Users'
    }
    else{
        table = 'project.Artists';
    }
    console.log(email,"email");
    
    let result;
    const pool = await poolPromise;

    try{
        const emailCheck = await pool.request()
            .input('Email', sql.NVarChar, email)
            .query(`SELECT * FROM ${table} WHERE email = @Email AND DELETED = 0`);
            if(emailCheck.recordset.length > 0){
                return res.status(409).json({ message: 'An account with this email already exists. Use a different email.' });
            }
    }
    catch(error){
    }
    try{
        result = await pool.request()
            .input("email", sql.NVarChar, email)
            .input("id", sql.Int, id)
            .query(`
                UPDATE ${table}
                SET Email = @email
                WHERE id = @id
            `);      
                return res.status(200).send({email}); 
        
        }
        catch(error){
            // logger.log(error.message)
            return res.status(500).json({message:'Internal server error'});       
        }
}

const updateUserName = async(req,res)=>{
    const {username} = req.body;
    const {id,role} = req.user;
    let table;
   
    
    let result;
    const pool = await poolPromise;
    try{
            const usernameCheck = await pool.request()
            .input('Username', sql.NVarChar, username)
            .query(`SELECT * FROM project.Users WHERE username = @Username AND DELETED = 0`);
            if(usernameCheck.recordset.length > 0){
                return res.status(409).json({ message: 'An account with this username already exists. Try a different username.' });
            }
    }
    catch(error){
          logger.log(error.message)
            return res.status(500).json({message:'Internal server error'}); 
    }


    try{
        result = await pool.request()
            .input("username", sql.NVarChar, username)
            .input("id", sql.Int, id)
            .query(`
                UPDATE project.Users
                SET Username = @username
                WHERE id = @id
            `);      
        return res.status(200).send({username}); 
        
        }
        catch(error){
            // logger.log(error.message)
            console.log(error.message);
            return res.status(500).json({message:'Internal server error'});       
        }
}

const updateName = async(req,res)=>{
    const {name} = req.body;
    const {id,role} = req.user;
   
    
    let result;
    const pool = await poolPromise;
    try{
            const nameCheck = await pool.request()
            .input('name', sql.NVarChar, name)
            .query(`SELECT * FROM project.Artists WHERE name = @name AND DELETED = 0`);
            if(nameCheck.recordset.length > 0){
                return res.status(409).json({ message: 'An account with this name already exists. Try a different username.' });
            }
    }
    catch(error){
        //   logger.log(error.message)
        console.log(error.message);
            return res.status(500).json({message:'Internal server error'}); 
    }


    try{
        result = await pool.request()
            .input("name", sql.NVarChar, name)
            .input("id", sql.Int, id)
            .query(`
                UPDATE project.Artists
                SET Name = @name
                WHERE id = @id
            `);      
                     return res.status(200).send({name}); 
        
        }
        catch(error){
            logger.log(error.message)
            return res.status(500).json({message:'Internal server error'});       
        }
        console.log('this should not print artist');
}


const deleteAccount = async(req,res)=>{


}


module.exports = {deleteAccount,updateArtist,updateUser,updateArtistGallery,updateUserName,updateEmail,updateName}