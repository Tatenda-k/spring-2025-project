stripe = require('../connections/stripe');
const poolPromise = require('../connections/database'); 
const sql = require('mssql');
const crypto = require('crypto');
const uuid = require('uuid');
const QRCode = require('qrcode');
const sesClient  = require('../connections/ses');
const {  SendEmailCommand,SendRawEmailCommand } = require("@aws-sdk/client-ses");
const path = require('path');
const ejs = require('ejs');
const {createInternalServerError,createBadRequestError,BadRequestError,createCustomError, CustomAPIError} = require('../errors');
const logger = require('../logger');

const bodyPath =path.join(__dirname, '../emailTemplates/qrCode.ejs');


const sendEmail = async(req,res,next)=>{
    let data = {}
    const pool = await poolPromise;
    const eventId = req.eventId;
    const userId = req.user.id;

    try{
          let  res =  await pool.request()
            .input('userId', sql.Int, userId)
            .query(`SELECT Username,Email FROM project.Users WHERE ID = @userId`);
            data.userName = res.recordset[0].Username;
            data.Email = res.recordset[0].Email;

    }
    catch(error){
       logger.error(error.message)
        return next(createInternalServerError());
    }
    
        const months=['January','February','March','April',"May","June","July",'August','September','October','November','December'];

    try{
       let  result =  await pool.request()
            .input('eventId', sql.Int, eventId)
            .query(`SELECT Name,Start,vicinity,url FROM project.Event
                JOIN project.EventLocation ON project.EventLocation.EventID = project.Event.ID
                WHERE EventID = @eventId`)
          let dateStart =  result.recordset[0].Start.toString().replace(/[-]/g, '/');
            dateStart =  Date.parse(dateStart);
            let jsDate = new Date(dateStart);
            let hours = jsDate.getHours();
            let minutes = jsDate.getMinutes();
            if(minutes <10) minutes = '0' + minutes;
                 if(hours > 12 || hours == 0){ 
                    if(hours > 12){
                        hours = hours -12; 
                        } 
                        hours= hours.toString();
                        minutes += ' AM';
                    }
                else{ minutes += ' PM';}
            result.recordset[0].Start = hours + ':' + minutes;
            result.recordset[0].Date = jsDate.getDate() + ', ' + months [jsDate.getUTCMonth()+1] + ', ' + jsDate.getFullYear();
            data.date = result.recordset[0].Date;
            data.vicinity = result.recordset[0].vicinity;
            data.time = result.recordset[0].Start;
            data.name = result.recordset[0].Name;
        

}
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    }
   
  let qrCodes = []
 
  for(const ticket of req.tickets){
    // console.log("ticket",ticket.qrCode);
    const buffer = ticket.qrCode
    qrCodes.push({
        cid:`${ticket.ticketId}@qr`,
        content: buffer,
        filename: `${ticket.ticketId}.png`,
        label: `ticket`
    })
  }
data.qrCodes = qrCodes;

//  const htmlBody = await ejs.renderFile(bodyPath, { qrCodes }); 
 const html = await ejs.renderFile(
    path.join(__dirname, '../emailTemplates', 'qrCode.ejs'),
       data
 )
   const boundary = `----=_Part_${Date.now()}`;

     let mimeParts = [];

     mimeParts.push(
    `--${boundary}`,
    `Content-Type: text/html; charset=UTF-8`,
    `Content-Transfer-Encoding: 7bit`,
    ``,
    html
  );

    for (const qr of qrCodes) {
    mimeParts.push(
      `--${boundary}`,
      `Content-Type: image/png`,
      `Content-Transfer-Encoding: base64`,
      `Content-Disposition: inline; filename="${qr.filename}"`,
      `Content-ID: <${qr.cid}>`,
      ``,
      qr.content.toString('base64') // must base64 encode
    );
  }

    mimeParts.push(`--${boundary}--`);


const rawMessage = [
    `From: "Local concert" <tatendasuubi@gmail.com>`,
    `To: tatendasw@gmail.com`,
    `Subject: 🎟️ Your Tickets are Ready!`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/related; boundary="${boundary}"`,
    ``,
    ...mimeParts,
  ].join('\r\n');
   const command = new SendRawEmailCommand({
    RawMessage: {
      Data: Buffer.from(rawMessage),
    },
  });
    const result = await sesClient.send(command);

  console.log('Email sent! Message ID:', result.MessageId);

res.status(200).send('');

}

const addStripeId = async(req,res,next)=>{
    //get the id from req.body, add it to the db, add the price_id for event too 
    const {stripeId,email} = req.body;
    // console.log(stripeId,email,"add stripeid");
    const pool = await poolPromise;
    try{
         const result =  await pool.request()
                .input("stripeId", sql.NVarChar, stripeId)
                .input("email",sql.NVarChar,email)
                .query (`UPDATE project.Artists SET StripeID = @stripeId WHERE Email = @email`)
        if(result.rowsAffected.length > 0){
            return {email: result.rowsAffected[0].Email}
        } 
        else{
            //is this possible ? 
            return;
        }
    }
    catch(error){
        logger.error(error.message)
         next(createInternalServerError());
    }
}

const getSetupStatus = async(req,res,next)=>{

    const id = await getStripeId(req,res,next);
    if(!id) return res.status(200).send();


}

const createStripeAccount = async (req,res,next)=>{
    const emailAddress =await getEmail(req,res,next);
    try{
        const account = await stripe.accounts.create({
        country: 'US',
        email: emailAddress.Email,
        controller: {
            fees: {
            payer: 'application',
            },
            losses: {
            payments: 'application',
            },
            stripe_dashboard: {
            type: 'express',
            },
        },
        });
        console.log(account,"account");
        req.body.stripeId = account.id;
        req.body.email = emailAddress.email;
        await addStripeId(req,res,next);
    if (!res.headersSent) {

        return res.status(200).json({id:account.id});
    }
    }
    catch(error){
        console.log(error)
    }
    //save the account in db table
    //retrieve the account Id, send it back or store it 
}


const getEmail = async(req,res,next)=>{
    const pool = await poolPromise;
    const{id}  = req.user;

    try{
        const result =  await pool.request()
                .input("id", sql.Int, id)
                .query(`SELECT Email FROM project.Artists
                 WHERE ID = @id;`);  
        if(result.recordset.length > 0){
            return {email: result.recordset[0].Email}
        }         
    }
    catch(error){
        console.log(error.message);
        return next(createInternalServerError());
    }
}

//work on return and refresh later 
const accountLink =async (req,res,next)=>{
    const  id = req.body.id;
    // console.log(req.body);

    try{
  const accountLink = await stripe.accountLinks.create({
  account: id,
  refresh_url: 'http://localhost:5173/artist/linkExpired',
  return_url: 'http://localhost:5173/artist/checkAccountStatus',
  type: 'account_onboarding',});
    // console.log(accountLink,"account")
    return res.status(200).json({url:accountLink.url});
}
catch(error){
    logger.error(error.message)
    return next(createInternalServerError());
}
}

const checkAccountStatus= async(req,res,next)=>{
    const result = await getStripeId(req,res,next);
    if(result){
        const{stripeId} = result;
    if(stripeId){
        try{
    const account = await stripe.accounts.retrieve(stripeId);
      
    if(account.details_submitted == true){
        console.log('complete');
        return res.status(200).json({completed:true});
    }
    else{
        return res.status(200).json({completed:false});
    }   
      }
        catch(error){return next(createInternalServerError());}
    }
        }
    return res.status(200).send();    
}

const getStripeId = async(req,res,next)=>{
    //no
    const{id,role} = req.user;
    console.log(id,role);
    let table;
    if(role == 'artist'){
        table = 'project.Artists';
    }
    else{
        table = 'project.Users'
    }
        const pool = await poolPromise;
    try{
        const result =  await pool.request()
                .input("id", sql.Int, id)
                .query(`SELECT StripeID FROM ${table}
                 WHERE ID = @id ;`);  
        if(result.recordset.length > 0){
            console.log(result);
            return {stripeId: result.recordset[0].StripeID}
        } 
        else{
            
            return;
        }
    }
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    }
}

const getArtistStripeId = async(req,res,next)=>{

    const priceId = req.body.priceId;
        const pool = await poolPromise;
    try{
        const result =  await pool.request()
                .input("priceId",sql.NVarChar,priceId)
                .query(`SELECT stripeID FROM project.Artists
                  JOIN project.Event ON project.Event.ArtistID = Project.Artists.ID WHERE  project.Event.PriceID = @priceId;`);  
        if(result.recordset.length > 0){
            console.log('found artist stripeId');
            return {stripeId: result.recordset[0].stripeID}
        } 
        else{
            return next(createBadRequestError());
        }
    }
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    }

}


const createCustomer = async (req, res,next) => {
    //we want to call createCustomer in the beginning of registration, so we will have the email in req.body//so let's make a button in the front end for now
    let customer;
    const email = req.body.email;

    try{
         customer = await stripe.customers.create({
            email: req.body.email,
        });
        }
        catch(error){
            logger.error(error.message)
            return next(createInternalServerError());

        }

      const stripeId = customer.id;
      const pool = await poolPromise;
    try{
         const result =  await pool.request()
                .input("stripeId", sql.NVarChar, stripeId)
                .input("email",sql.NVarChar,email)
                .query (`UPDATE project.Users SET StripeID = @stripeId WHERE Email = @email`)
        if(result.rowsAffected.length > 0){
            return res.status(200).json({});
        } 
        else{
            return res.status(400).send();
        }
    }
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    } 
}

const createStripeProduct = async(req,res,next)=>{
//eventName and userd
const eventName = req.body.name;
const eventId = req.body.eventId;
// || req.user.id 

    try{
    const product = await stripe.products.create({
        name: eventName,
    });
   

    return ({ id:product.id }); // Here we will get the productID
    }
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    }
}

// create price for the product
const createStripePrice = async(req,res,next)=>{
    //send the price

    const eventId = req.body.eventId;
    const amount =Number(req.body.price).toFixed(2) * 100;
    

    const stripeProduct = await createStripeProduct(req,res,next);
    if(!stripeProduct){
        return;
    }
    
    try{
        const price = await stripe.prices.create({
        unit_amount: amount,
        currency: 'usd',
        product: stripeProduct.id, 
        });

    //     const priceId = price.id

    //      const pool = await poolPromise;
    //  await pool.request()
    //     .input('eventId', sql.Int, eventId)
    //     .input('priceId', sql.NVarChar, price.id)
    //     .query(`UPDATE project.Event 
    //         SET PriceID = @priceId
    //         WHERE ID = @eventId`);
    //         return res.status(200).json();
   return { priceId:price.id };
    }
    catch(error){
        logger.error(error.message)
        return next(createInternalServerError());
    }
 
}

const stripePriceId = async(req,res,next)=>{
    const id = req.body.eventId;
    try{
        const pool = await poolConnection;
          const result =  await pool.request()
                .input("id", sql.Int, id)
                .query(`SELECT PriceID FROM project.Event
                 WHERE ID = @id;`);  
            if(result.recordset.length >0){
                return({priceId: result.recordset[0]});
            }
            else{
                return next(createBadRequestError());
            }
    }
    catch(error){
        return next(createInternalServerError());
    }
}

const stripeCheckout = async(req,res,next)=>{
    console.log('stripe checkout session');
   
          await checkAvailability(req,res,next);
          console.log('finished checking availability');
        if(res.headersSent){ console.log('done'); return};

        const artist = await getArtistStripeId(req,res,next);
        console.log(artist,'artist');
        if( !artist ){
            return;
        }
        const priceId = req.body.priceId
        const artistStripeId = artist.stripeId;
        const eventId = req.body.eventId;
        try{
            console.log('creating session');
        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: [
                {
                price: priceId,
                quantity: req.body.count,
                },
            ],
            expires_at : Math.floor(Date.now() / 1000) + 30 * 60,
              payment_method_types: ['card'], 
            payment_intent_data: {
                application_fee_amount: 100,
                transfer_data: {
                destination: artistStripeId,
                },
            },
            success_url: 'http://localhost:5173/user/success?session_id={{CHECKOUT_SESSION_ID}}',
            cancel_url: 'http://localhost:5173/user',
            // return_url:'http://localhost:5173/user'
            });
            //use the session.id
                   //send the sessionId, and use it to check
            console.log(session);
        return res.status(200).json({'url':session.url});

        }
        catch(error){
            console.log(error.message);
            return next(createInternalServerError());
        }

    }
const generateTicket=()=>{
    const ticketId = uuid.v4()+Date.now()// + req.user.id;
    const sign= crypto.createHmac('sha256',process.env.CRYPTO_SECRET_KEY)
    .update(ticketId)
    .digest('hex')
    const ticket = `http://localhost:5000/api/v1/tickets/validate?ticket=${ticketId}&signature=${sign}`
    return {ticket,ticketId};


    //store this in the database
    
}
    const generateQrCode=async(req,res,next)=>{
        const resp = generateTicket();
        const ticket =  await   QRCode.toBuffer(resp.ticket, { type: 'png' });
        const ticketId = resp.ticketId;
        req.ticket = ticket;
        return {ticketId,ticket};
    }

    const getEventIdFromPrice= async(req,res,next)=>{
        const priceId = req.body.priceId
        const pool = await poolPromise;
        try{

        query = (
        `SELECT ID FROM project.Event WHERE PriceID = '${priceId}'`)
       result = await  pool.query(query);
       console.log('finished getEventIdFrom',result.recordset[0].ID)
                return {eventId: result.recordset[0].ID}
        }
        catch(error){
            logger.error(error.message)
            return next(createInternalServerError());
        }
    }
    const confirmTicket= async(req,res,next)=>{
      
        const sessionId = req.params['session_id'].substring(1, 67);
       
        const session = await stripe.checkout.sessions.retrieve(sessionId,
            {
                    expand: ['line_items'],
                },
                        );
        let ticket;
        if(session.status != 'complete'){
            return next(createCustomError('Failed to verify purchase'));
        }

        req.body.priceId = session.line_items.data[0].price.id;
        const count = session.line_items.data[0].quantity;
        const event = await getEventIdFromPrice(req,res,next)
         const userId = req.user.id;
        req.body.priceId = session.line_items.data[0].price.id;
        if(! event) return;
        const pool = await poolPromise;
        const transaction = new sql.Transaction(pool);
        await transaction.begin();   
        req.tickets= []; 
        const eventId = Number(event.eventId);
        for(let m =0 ;m<count;m++){

        const request = new sql.Request(transaction);
       
        ticket =  await generateQrCode(req,res,next);
        if(!ticket) return next(createInternalServerError());
       
        
        const ticketId = ticket.ticketId;
        console.log(ticketId,"ticketId");

        try{
         const query = `
            INSERT INTO project.EventAttendees (UserID,EventID ,TicketId)
            VALUES (@userId, @eventId, @ticketId)`;   
         await request
            .input('userId', sql.Int, userId)
            .input('eventId', sql.Int, eventId)
            .input('ticketId', sql.NVarChar, ticketId)
            .query(query);
        }
        catch(error){
            logger.error(error.message)
            return next(createInternalServerError());
        }
        try{
            const query = `UPDATE project.Event
                SET Sold = Sold + 1
                WHERE ID = @eventId`
            await request
            .query(query);
        }
         catch(error){
            logger.error(error.message)
            return next(createInternalServerError());
        }
        req.tickets.push({qrCode: req.ticket,ticketId: ticketId})
        
    }
        await transaction.commit();
      
        req.eventId = eventId;
        await  sendEmail(req,res,next);
        return res.status(200).send();
    }

    const decreaseAvailable = async (req,res,next)=>{

        console.log('not yet implemented decrease available');
          const query = `UPDATE project.Event
                SET Available = Available - 1
                WHERE EventID = eventId`
            await pool.request()
            .query(query);


    }
        const increaseAvailable = async (req,res,next)=>{

        console.log('not yet implemented decrease available');
          const query = `UPDATE project.Event
                SET Available = Available + 1
                WHERE EventID = eventId`
            await pool.request()
            .query(query);

    }
    const checkAvailability = async(req,res,next)=>{
        const eventId = req.body.eventId;
        const count =  req.body.count;
        console.log(eventId);
    try{
     const pool = await poolPromise;
          const query = `UPDATE project.Event
                SET Available = Available - 1
                WHERE ID = @eventId AND Available >= @count`
           result =  await pool.request()
            .input('eventId', sql.Int, eventId)
            .input('count',sql.Int,count)
            .query(query)
            if(result.rowsAffected == 0){
                try{
                result =  await pool.request()
                    .input('eventId', sql.Int, eventId)
                    .input('count',sql.Int,count)
                    .query(`SELECT Available FROM project.Event WHERE ID = @eventId AND Available >= @count`)

                return next(createCustomError(`{result.recordset[0].Available} available tickets at the moment try again later`));}
                 catch(error){
                    logger.error(error.message)
                    return next (createInternalServerError());
                }
            }
            return;
        }
        catch(error){
            logger.error(error.message)
            return next (createInternalServerError());
        }
    }

const deleteAccount = async(req,res)=>{

await stripe.accounts.del('acct_1R4pm5PpsfMQGo1M');
return res.status(200).send();
}

module.exports = {sendEmail,confirmTicket, createStripeAccount,accountLink,checkAccountStatus,createCustomer,
    createStripePrice,stripeCheckout,getArtistStripeId,deleteAccount,generateQrCode, getSetupStatus,
    }