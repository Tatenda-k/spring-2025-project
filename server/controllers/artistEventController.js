const poolPromise = require('../connections/database'); 
const sql = require('mssql');
const {createInternalServerError,createBadRequestError,BadRequestError,InternalServerError,createCustomError} = require('../errors');
const{saveImage,deleteImage,generateImageUrl} = require('../models/s3');
const {createStripePrice} = require('./stripeController');
const logger = require('../logger');
const path = require('path');
const ejs = require('ejs');
const sesClient  = require('../connections/ses');
const {  SendEmailCommand,SendRawEmailCommand } = require("@aws-sdk/client-ses");

const createEvent = async(req,res,next)=>{

    const artistId = req.user.id;
    const {name,description,end,start,date,capacity,threshold,price,location,room,genres,timezone} = req.body;
    const{lat,lng,city,state,country,address,vicinity,url} = location;
    const sold = 0;
    let startTime = '';
    let endTime = '';
    const pool = await poolPromise;
    try{
    const[hours,minutes] = start.split(":").map(Number);
    const[hoursE,minutesE] = end.split(":").map(Number);
        
    try{
       const query = `SELECT Name FROM  project.Event WHERE ArtistID = @artistId AND Name = @name AND DELETED =0`;
       const  result =  await pool.request()
            .input('name', sql.NVarChar, name)
            .input('artistId', sql.Int, artistId)
            .query(query);
        if(result.recordset.length > 0){
            return  next(createCustomError('Cannot have duplicate event names for same user',400));
        }      
    }
    catch(error){
        logger.error(error.message);
        return next(createInternalServerError());

    }
    console.log('checking for stripe account');
     try{
            const result =  await pool.request()
                    .input("artistId",sql.Int,artistId)
                    .query(`SELECT stripeID FROM project.Artists
                         WHERE  project.Artists.ID = @artistId;`);  
            if(result.recordset[0].stripeID == null  &&  price > 0){
                console.log('found artist stripeId',price);
                return next(createCustomError('You cannot create a priced event without a stripe account',400));
            } 
            console.log(result.recordset[0].stripeID == null,"stripeId found",price);
            
        }
        catch(error){
            logger.log(error.message)
            return next(createInternalServerError());
        }


    const dateObject = new Date(date);
    var timeObject = new Date(dateObject.getFullYear(),dateObject.getMonth(),dateObject.getDate(),hours,minutes);
    var endTimeObject = new Date(dateObject.getFullYear(),dateObject.getMonth(),dateObject.getDate(),hoursE,minutesE);

     startTime = timeObject.toISOString();
     endTime = endTimeObject.toISOString();
    }
    catch(error){
        logger.error(error.message);
        return next(createInternalServerError());
    }
    let id = '';
    let result = [];
    let priceId;
    if(req.body.price > 0){
            console.log(req.body.price,"creating price");

    const stripePriceId = await createStripePrice(req,res,next);
    if(!stripePriceId){
        return next(createInternalServerError());
    }
     priceId = stripePriceId.priceId ;
     console.log(priceId,"priceId in create");
    }
    else{
        priceId = null;
    }
    
    
    try{
            const query = `
                  INSERT INTO project.Event(name,description,[start],capacity,timezone,threshold,price,[end],artistId,available,room,priceId,Sold)
                   OUTPUT INSERTED.ID
                  VALUES (@name,@description,@startTime,@capacity,@timezone,@threshold,@price,@endTime,@artistId,@capacity,@room,@priceId,@sold)
                `;
                result =  await pool.request()
                  .input('Name', sql.NVarChar, name)
                  .input('Description', sql.NVarChar, description)
                  .input('room', sql.NVarChar, room)
                  .input('startTime', sql.DateTime, startTime)
                  .input('capacity',sql.Int,capacity)
                  .input('threshold',sql.Int,threshold)
                  .input('Price',sql.Int,price)
                  .input('endTime',sql.DateTime,endTime)
                  .input('artistId',sql.Int,artistId)  
                  .input('priceId',sql.NVarChar,priceId)
                  .input('sold',sql.Int,sold)
                  .input('timezone',sql.NVarChar,timezone)
                  .query(query);
                   id = result.recordset[0].ID;
        }
        catch(error){
            logger.error(error.message);
            if(error.number == 2627){ console.log('here'); return next(createCustomError('Cannot have duplicate event names for same user',400))};

            return next(createInternalServerError());
        }
        if(result.recordset.length > 0){
            try{
                const query = `INSERT INTO project.EventLocation(lat,lng,city,state,country,address,eventId,url,vicinity)
                VALUES(@lat,@lng,@city,@state,@country,@address,@eventId,@url,@vicinity)`;
                await pool.request()
                  .input('Lat', sql.Decimal, lat)
                  .input('Lng', sql.Decimal, lng)
                  .input('city', sql.NVarChar, city)
                  .input('state',sql.NVarChar,state)
                  .input('country',sql.NVarChar,country)
                  .input('address',sql.NVarChar,address)
                  .input('eventid',sql.Int,id)
                  .input('url',sql.NVarChar,url)
                  .input('vicinity',sql.NVarChar,vicinity)
                  .query(query);
            }
            catch(error){
                logger.error(error.message);
                return next(createInternalServerError());
            }
            // console.log('returning response');
            
            if(genres){
                
                for(const genre of genres){
                    try{
                    const query = `INSERT INTO project.EventGenre(EventID,Genre) VALUES(@eventId,@genre)`;
                    await pool.request()
                    .input('eventId',id)
                    .input('genre',genre)
                    .query(query);                      
                }
                catch(error){
                logger.error(error.message);
               
                
                return next(createInternalServerError());

                }
            }
        }
             req.body.eventId = id;
                req.body.name = name;
           console.log('about to create new notification');
            await createNotificationNewEvent(req,res,next);
                if(res.headersSent){
                    return;
                }
                console.log('created event notification',id);
                 return res.status(200).json({id:id});
        }
        return next(createInternalServerError());
}

const addEventPoster = async(req,res,next)=>{
        console.log(req.file,"req.file");
    if(!req.file){
        return next(createBadRequestError('no image provided'));
    }
   
    const id = req.body.eventId;
    const imageLink = await saveImage(req,res);
    console.log('imageLink',imageLink);
    if(!imageLink){
    return next(createInternalServerError());
    }
    // console.log('imageLink',imageLink);
    console.log('id',id,imageLink,'imageLink');

    const query = `
      UPDATE project.Event 
      SET Poster = @imageLink WHERE ID = @id`;
    
    try{
    const pool = await poolPromise;

    result = await pool.request()
            .input("id", sql.Int, id)
            .input("imageLink", sql.NVarChar, imageLink)
            .query(query);     
    }
    catch(error)         
    {
        logger.error(error.message);
        return res.status(500).send('Internal Server Error');
    }
    console.log('imageLink',imageLink);
       const image = await generateImageUrl(imageLink);
        if(image){
        console.log('image',image);
    return res.status(200).json({image});
        }
        return next(createCustomError('Failed to get image'));

}

const deleteEventPoster = async(req,res,next)=>{

    const userId = req.user.id;
    const eventId = req.query.eventId;
   const pool = await poolPromise
    let result = [];

     try{
     result = await pool.request()
                .input("eventId", sql.Int, eventId)
                .input("userId",sql.Int,userId)
                .query(`SELECT Poster FROM project.Event WHERE 
                    ArtistID = @userId AND ID = @eventId`);   
                const Poster = result.recordset[0].Poster;
                if(!Poster){ return next(createBadRequestError('no image found'))};
                await deleteImage(Poster);

                   }
                catch(error){
                    logger.error(error.message);
                    return next(createInternalServerError())

                }

                const imageLink = null;

                const query = `
                UPDATE project.Event 
                SET Poster = @imageLink WHERE id = @eventId
                `;
                
            try{
                const pool = await poolPromise;

                result = await pool.request()
                        .input("eventId", sql.Int, eventId)
                        .input("imageLink", sql.NVarChar, imageLink)
                        .query(query);  
            }
            catch(error){
                logger.error(error.message);
                return next(createInternalServerError());
            }
            return res.status(200).send(' poster removed')

}

const getLocation = async (id) =>{
    const pool = await poolPromise;
    try{
     result = await pool.request()
                        .input("id", sql.Int, id)
                        .query(`SELECT vicinity,url from  project.EventLocation WHERE EventId = @id and DELETED = 0`);   
        if(result.recordset.length >0){
            const{vicinity,url} = result.recordset[0];
            return {vicinity,url};
        }
        else{
            return;
        }
        
    }
    catch(error) {
        logger.error(error.message);
        throw new InternalServerError();
    }
}

const getMyEvents = async(req,res,next)=>{
   
    const artistId =req.body.id || req.user.id;
    const pool = await poolPromise;
    let result = '';
    try{
     result = await pool.request()
                        .input("artistId", sql.Int, artistId)
                        .query(`SELECT * FROM project.Event WHERE artistId = @artistId and DELETED = 0`);   
    }
    catch(error) {
        logger.error(error.message);
        return next(createInternalServerError());
    }       
    let events = []; 
    // let date = '';
    // let jsDate = ''
    let hours = '';
    let minutes = '';
    if (result.recordset.length > 0) {
        const months=['January','February','March','April',"May","June","July",'August','September','October','November','December'];
        for(let j = 0; j< result.recordset.length;j++){
            //  console.log(result.recordset[j]);
            if(result.recordset[j].Poster){
            result.recordset[j].Poster =  await generateImageUrl(result.recordset[j].Poster);
            }
            //get start and end, convert to date, extract start, end, time
            // console.log(result.recordset[j].Start,typeof result.recordset[j].Start);
                let dateStart =  result.recordset[j].Start.toString().replace(/[-]/g, '/');
                // console.log(result.recordset[j].Start);
                dateStart =  Date.parse(dateStart);
                let jsDate = new Date(dateStart);
                hours = jsDate.getHours();
                minutes = jsDate.getMinutes();
                if(minutes <10) minutes = '0' + minutes;
                if(hours > 12 || hours == 0){ (hours= hours-12).toString(); minutes += ' AM';}
                else{ minutes += ' PM';}
                result.recordset[j].Start = hours + ':' + minutes;
                // console.log(jsDate);
                result.recordset[j].Date = jsDate.getDate() + ', ' + months [jsDate.getUTCMonth()+1] + ', ' + jsDate.getFullYear();
                let dateEnd =  result.recordset[j].End.toString().replace(/[-]/g, '/');
                dateEnd =  Date.parse(dateEnd);
                jsDate = new Date(dateEnd);
                hours = jsDate.getHours();
                minutes = jsDate.getMinutes();
                if(minutes <10) minutes = '0' + minutes;

                 if(hours > 12 || hours == 0){ (hours= hours-12).toString(); minutes += ' AM';}
                else{ minutes += ' PM';}
                result.recordset[j].End = hours + ':' + minutes;       
                const{vicinity,TimeZone,Room,Poster,Name,Description,Price,Capacity,Threshold,Start,End,Sold,ID} = result.recordset[j];
                try{
                const location = await  getLocation(result.recordset[j].ID);
                                events.push({vicinity,TimeZone,ID,Room,Poster,Name,Description,Price,Capacity,Threshold,Start,End,Date:result.recordset[j].Date,Sold,location});
                }
                catch(error){
                    return next(createInternalServerError);
                }
        }
    //returns a list of images
    return res.status(200).json({events});


    }
    else{
        console.log('no events');
        return res.status(200).json({events:[]});
    }


}

const cancelEvent = async(req,res,next)=>{
    // if(req.user.role != 'artist'){
    //     console.log("unauthorized")
    //     return res.status(404).json({message:'unauthorized access'});
    // }

    const eventId = req.body.eventId;
    const pool = await poolPromise;
    try{
     result = await pool.request()
                        .input("eventId", sql.Int, eventId)
                        .query(`UPDATE  project.Event SET DELETED = 1 WHERE ID = @eventID`);   

     if(result.rowsAffected.length > 0){
        //delete from locations too
        // await pool.request()
        // .input("eventId",sql.Int,eventId)
        // .query(`DELETE FROM project.EventLocation WHERE EventID = @eventID`);
        console.log('we need to test deleting the location too');
        req.body.eventId = eventId;

       await createNotificationCancelEvent(req,res,next);

        return res.status(200).send();
     }
     else{
        return next(createInternalServerError());

     }
    }
    catch(error){
        logger.error(error.message);
        return next(createInternalServerError());
    }

    
}

const createNotificationNewEvent = async(req,res,next)=>{

    const eventId = req.body.eventId;
    const name = req.body.name
    const pool = await poolPromise;
    let artistName = '';
    console.log(req.body,'createing notification');

     try{
    const  result = await pool.request()
                        .input("eventId", sql.Int, eventId)
                        .query(`SELECT project.Artists.Name FROM project.Artists 
		                       JOIN project.Event   ON project.Event.ArtistID = project.Artists.ID 
                               WHERE project.Event.ID = @eventId`);  
        artistName = result.recordset[0].Name;
        console.log('notification created')
    }
    catch(error) {
        logger.error(error.message);
        return next(createCustomError(' Error creating notifications',500));
    }       

    const message = `${artistName} has created a new event ${name}`

    try{
       const res =   await pool.request()
                        .input("eventId", sql.Int, eventId)
                        .input("message", sql.NVarChar, message)
                        .query(`INSERT INTO project.Notifications (Title, Message,EventID)
                            OUTPUT INSERTED.ID
                            VALUES ('New Event',@message,@eventId)`);   
            req.body.notificationId = res.recordset[0].ID;
            addToUserNotifications(req,res,next);
            console.log('finished createNOtificationNewEvent');

     }
     catch(error){
        logger.error(error.message);
        return next(createCustomError(' Error creating notifications',500));
     }
     return;

}

const createNotificationCancelEvent = async(req,res,next)=>{
    console.log('creating cancel cevent notficaiton');

    const artistId = req.user.id;
   const eventId =  req.body.eventId ;
        let data = {}

    
    const pool = await poolPromise;

       try{
         const query = `SELECT project.Event.Name, project.Artists.Name,Start
          FROM  project.Event 
          JOIN project.Artists ON project.Artists.ID = project.Event.ArtistID
          JOIN project.EventLocation ON project.EventLocation.EventID = project.Event.ID
          AND project.Event.ID = @eventId`;
         const  result =  await pool.request()
            .input('eventId', sql.Int, eventId)
            .query(query);

            data.eventName = result.recordset[0].Name[0];
            data.artistName = result.recordset[0].Name[1];

            const months=['January','February','March','April',"May","June","July",'August','September','October','November','December'];
            let dateStart =  result.recordset[0].Start.toString().replace(/[-]/g, '/');
            dateStart =  Date.parse(dateStart);
            let jsDate = new Date(dateStart);
            let hours = jsDate.getHours();
            let minutes = jsDate.getMinutes();
            if(hours > 12 || hours == 0){ (hours= hours-12).toString(); minutes += ' AM';}
            else{ minutes += ' PM';}
            result.recordset[0].Start = hours + ':' + minutes;
            result.recordset[0].Date = jsDate.getDate() + ', ' + months [jsDate.getUTCMonth()+1] + ', ' + jsDate.getFullYear();
            data.date = result.recordset[0].Date;
            data.vicinity = result.recordset[0].vicinity;
            data.time = result.recordset[0].Start;
            data.timezone = result.recordset[0].timezone;

            
       
    }
    catch(error){
        logger.error(error.message);
        return next(createInternalServerError());

    }

    console.log(req.body);

    const message = `${data.eventName} by ${data.artistName} for ${data.date} has been cancelled `

    try{
         const result = await pool.request()
                        .input("eventId", sql.Int, eventId)
                        .input("message", sql.NVarChar, message)
                        .query(`INSERT INTO project.Notifications (Title, Message,EventID)
                             OUTPUT INSERTED.ID
                            VALUES ('Cancelled Event',@message,@eventId)`);   
            req.body.notificationId = result.recordset[0].ID;
             req.body.data = data;
            console.log('sending cancellation notifications',data);

           await  addToDeletedNotifications(req,res,next);
           if(res.headersSent) return;
           console.log('sending cancellation',data);
          
           await sendCancellation(req,res,next);
           if(res.headersSent) return;
     }
     catch(error){
        logger.error(error.message);
        return next(createCustomError(' Error creating notifications',500));

     }
     return;

}

const addToUserNotifications = async(req,res,next)=>{

    const pool = await poolPromise;

    const notificationId = req.body.notificationId;
    const userId = req.user.id;
      try{
         const result = await pool.request()
                        .input("notificationId", sql.Int, notificationId)
                        .input("userId", sql.Int, userId)
                        .query(`INSERT INTO project.UserNotifications (UserID, NotificationID)
                              SELECT UserID,@notificationId
                              FROM project.ArtistFollowers 
                              WHERE ArtistID = @userId`);   
        console.log('added to user notifications');
     }
     catch(error){
        logger.error(error.message);
        return next(createCustomError(' Error creating notifications',500));

     }
     return;


}


const addToDeletedNotifications = async(req,res,next)=>{

    const pool = await poolPromise;
     let data = req.body.data ;

    const notificationId = req.body.notificationId;
    const userId = req.user.id;
    const eventId = req.body.eventId
      try{
         const result = await pool.request()
                        .input("notificationId", sql.Int, notificationId)
                        .input("userId", sql.Int, userId)
                        .input("eventId",sql.Int,eventId)
                        .query(`INSERT INTO project.UserNotifications (UserID, NotificationID)
                              SELECT UserID,@notificationId
                              FROM (
                              SELECT UserID
                               FROM project.ArtistFollowers 
                              WHERE ArtistID = @userId

                              UNION

                              SELECT UserID
                              FROM project.EventAttendees 
                              WHERE EventID = @eventId
                              )
                              AS Users
                              ` );   
     }
     catch(error){
        logger.error(error.message);
        return next(createCustomError(' Error creating notifications',500));

     }
     return;


}

const sendCancellation = async(req,res,next)=>{
    let  data = req.body.data;
    // let data = {};
    console.log('send cancellation')
        const userId = req.user?.id ;
        const eventId = req.body.eventId;
        const pool = await poolPromise;
        const notificationId = req.body.notificationId;

            try{
         const result = await pool.request()
                        .input("notificationId", sql.Int, notificationId)
                        .input("userId", sql.Int, userId)
                        .input("eventId",sql.Int,eventId)
                        .query(`SELECT UserID,Email,Username
                            FROM project.EventAttendees
                            JOIN project.Users ON project.Users.ID = project.EventAttendees.UserID
                            WHERE EventID = @eventId GROUP BY UserID,Email,Username`)
                    if(result.recordset.length > 0){
                        for(let i = 0;i < result.recordset.length;i ++){
                           
                            data.email = result.recordset[i].Email;
                            data.userName = result.recordset[i].Username;
                            
                            req.body.data = data;

                            console.log('sending cancellation email to ',data.UserName );
                            sendCancellationEmail(req,res,next);

                        }
                    }
            }
            catch(error){
                logger.error(error.message);
                return next(createCustomError(' Error sending emails',500));
            }

                

}

const sendCancellationEmail = async(req,res,next)=>{
    let data = req.body.data;
    const email = data.email;
        
            
    //  const htmlBody = await ejs.renderFile(bodyPath, { qrCodes }); 
     const html = await ejs.renderFile(
        path.join(__dirname, '../emailTemplates', 'cancellationNotice.ejs'),data);
       const boundary = `----=_Part_${Date.now()}`;
    
         let mimeParts = [];
    
         mimeParts.push(
        `--${boundary}`,
        `Content-Type: text/html; charset=UTF-8`,
        `Content-Transfer-Encoding: 7bit`,
        ``,
        html
      );
    
       
    
        mimeParts.push(`--${boundary}--`);
    
    
    const rawMessage = [
        `From: "Local concert" <tatendasuubi@gmail.com>`,
        `To: tatendasw@gmail.com`,
        `Subject: Cancelled event!`,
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
    
    // res.status(200).send('');
}

module.exports = {createEvent,addEventPoster,getMyEvents,cancelEvent,deleteEventPoster,sendCancellation};