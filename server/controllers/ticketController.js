const poolPromise = require('../connections/database'); 
const sql = require('mssql');
const ejs = require('ejs');
const crypto = require('crypto');
const {createInternalServerError,createBadRequestError,BadRequestError,createCustomError, CustomAPIError} = require('../errors');
const path = require('path');

const logger = require('../logger');

const verifyTicket = async(req,res,next)=>{

  console.log('verifying ticket');
    const pool = await poolPromise;
    const ticketId = req.query.ticket;
    const signature = req.query.signature;
    //search db

    console.log('ticketId',ticketId);
    console.log('signature',signature);
    try{
     await pool.request()
     .input("ticketId", sql.NVarChar, ticketId)
     .query(`SELECT * FROM project.EventAttendees WHERE TicketId = @ticketId`);
    }
    catch(error){
        logger.log(error.message);
        return next(createInternalServerError());
    }
    const sign= crypto.createHmac('sha256',process.env.CRYPTO_SECRET_KEY)
        .update(ticketId)
        .digest('hex')
    if(sign ==signature){
            try{
              const result =   await pool.request()
                .input("ticketId", sql.NVarChar, ticketId)
                .query(`SELECT Name,[Start] 
                    FROM project.Event JOIN 
                    project.EventAttendees on project.Event.ID = project.EventAttendees.EventID WHERE
                     TicketId = @ticketId  AND Used = 0`);
                if(result.recordset.length == 0){
                        //  return res.render('validateTicket.ejs',{valid:'already used'});
                       console.log('already used');
                    return res.render('validateTicket.ejs',{valid:'already used'});

                        return res.status(201).send('Ticket already used');
                }
                else{
                    const months=['January','February','March','April',"May","June","July",'August','September','October','November','December'];

                     const {Name}= result.recordset[0]
                    let dateStart =  result.recordset[0].Start.toString().replace(/[-]/g, '/');
                    dateStart =  Date.parse(dateStart);
                    let jsDate = new Date(dateStart);
                    date= jsDate.getDate()  + " " + months [jsDate.getUTCMonth()+1] + ', ' + jsDate.getFullYear();
                    return res.render('validateTicket.ejs',{valid:'valid',event:Name,date,ticketId});

                }
                }                
            catch(error)
            {
                logger.log(error.message);
                return next(createInternalServerError());
            }
        return res.status(200).send('Ticket approved');
    }
    else{
        return res.render('validateTicket.ejs',{valid:'invalid'});
        return res.status(400).send('invalid ticket');
    }
}

 const useTicket = async(req,res,next)=>{
    console.log('using ticket');
    const ticketId = req.params.ticketId;
    // const ticketId = req.query.ticketId;

    const pool = await poolPromise;
    console.log('ticketId',ticketId);

    try{
        const result =   await pool.request()
        .input("ticketId", sql.NVarChar, ticketId)
        .query(`UPDATE project.EventAttendees SET Used = 1 WHERE TicketId = @ticketId`);
        if(result.rowsAffected[0] == 0){
                    return res.render('validateTicket.ejs',{valid:'already used'});
                return res.status(201).send('Ticket already used');
        }
        }                
        catch(error)
        {
            logger.log(error.message);
            return next(createInternalServerError());
        }
    return res.status(200).send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Ticket Used</title>
                <style>
                body {
                    margin: 0;
                    background-color: #2f2f2f;
                    color: white;
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    text-align: center;
                }
                .message {
                    padding: 2rem;
                    background-color: #3a3a3a;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                }
                </style>
            </head>
            <body>
                <div class="message">
                <h1>✅ Ticket Successfully Marked as Used</h1>
                <p>Thank you! This ticket has been verified.</p>
                </div>
            </body>
            </html>
            `);

}

module.exports = {useTicket,verifyTicket}