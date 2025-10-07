const poolPromise = require('../connections/database'); 
const sql = require('mssql');
const {createInternalServerError,createBadRequestError,BadRequestError,InternalServerError, createCustomError} = require('../errors');
const{generateImageUrl, saveImage} = require('../models/s3');
const logger = require('../logger');

const getDates = (result,j)=>{
      let hours = '';
        let minutes = '';
        const months=['January','February','March','April',"May","June","July",'August','September','October','November','December'];
    let dateStart =  result.recordset[j].Start.toString().replace(/[-]/g, '/');
                result.recordset[j].StartDate = result.recordset[j].Start;
                result.recordset[j].EndDate = result.recordset[j].End;
                dateStart =  Date.parse(dateStart);
                let jsDate = new Date(dateStart);
                hours = jsDate.getHours();
                minutes = jsDate.getMinutes();
                if(minutes <10) minutes = '0' + minutes;
                 if(hours > 12 || hours == 0){ 
                    if(hours > 12){
                        hours = hours -12; 
                        } 
                        hours= hours.toString();
                        minutes += ' AM';
                    }
                else{ minutes += ' PM';}
                result.recordset[j].Start = hours + ':' + minutes;
                result.recordset[j].Date = jsDate.getDate() + ', ' + months [jsDate.getUTCMonth()] + ', ' + jsDate.getFullYear();
                let dateEnd =  result.recordset[j].End.toString().replace(/[-]/g, '/');
                dateEnd =  Date.parse(dateEnd);
                jsDate = new Date(dateEnd);
                hours = jsDate.getHours();
                minutes = jsDate.getMinutes();
                 if(minutes <10) minutes = '0' + minutes;
                 if(hours > 12 || hours == 0){ 
                    if(hours > 12){
                        hours = hours -12; 
                        } 
                        hours= hours.toString();
                        minutes += ' AM';
                    }
                else{ minutes += ' PM';}
                result.recordset[j].End = hours + ':' + minutes;
    
}

const getArtists = async(req,res,next)=>{
    let result;
    let artists=[]
    const pool = await poolPromise;
      try{
         result = await pool.request()
                .query(`SELECT ID, Name,ProfilePicture,Biography,City,Country,State FROM project.Artists WHERE Deleted = 0 `);   
        }
        catch(error) {
            logger.log(error.message);
            return next(createInternalServerError());
        }  
        for(let i = 0;i<result.recordset.length;i++){
            if(result.recordset[i].ProfilePicture){
                result.recordset[i].ProfilePicture = await generateImageUrl(result.recordset[i].ProfilePicture)
            }
            artists.push(result.recordset[i]);
        }
        return res.status(200).send({artists:artists});
}

const getEvents = async (req,res,next)=>{

    console.log(req.query.page,'pageNumber');
    const page = parseInt(req.query.page, 10) || 1;

    let result;
    const pool = await poolPromise;
      try{
         result = await pool.request()
                
                .input('page',sql.Int,page)
                .query(`SELECT project.Event.ID, project.Event.Deleted, ArtistID,Name,Sold,Available,Description,Room,Poster,Price,Capacity,Threshold,[Start],[End],vicinity,url,PriceID FROM project.Event 
                INNER JOIN project.EventLocation ON project.Event.ID = project.EventLocation.EventID 
                WHERE Start >= DATEADD(MONTH, -1, GETDATE()) 
                ORDER BY [Start] ASC
                OFFSET (@page -1) * 15 ROWS
                FETCH NEXT 15 ROWS ONLY;`);   
        }
        catch(error) {
            logger.log(error.message);
            return next(createInternalServerError());
        }    
        let events=[]
        if (result.recordset.length > 0){
        for(let j = 0; j< result.recordset.length;j++){

                if(result.recordset[j].Poster){
                result.recordset[j].Poster =  await generateImageUrl(result.recordset[j].Poster);
                }
                getDates(result,j)
                req.body.eventId = result.recordset[j].ID;
                const genres = await getGenres(req,res,next);
                if(res.headersSent) return;
                if(genres){
                    result.recordset[j].genres = genres.genres;
                }
            events.push(result.recordset[j]);
            // console.log('event')
        }
       }
       return res.status(200).json({events});
}

const getArtist = async(req,res,next)=>{
    //get 
    const eventId = req.params['eventId'];
    const pool = await poolPromise;
    try{
        const result = await pool.request()
            .input("eventId",sql.Int,eventId)
            .query(`SELECT project.Artists.ID, project.Artists.Name,ProfilePicture,Biography,City,Country,[State] FROM project.Artists JOIN project.Event ON 
        project.Event.ArtistID = project.Artists.ID WHERE project.Event.ID = @eventId`);
            if(result.recordset.length > 0){
                    if(result.recordset[0].ProfilePicture){
                        result.recordset[0].ProfilePicture = await generateImageUrl(result.recordset[0].ProfilePicture);
                    }
                    return res.status(200).send({'artist': result.recordset[0]});
                }
                else{
                    return next(createCustomError('Failed to find artist'));
                }
                }
                catch(error){
                    console.log(error)
                    return next(createInternalServerError());
                }
}

const getGenres= async(req,res,next)=>{
    const eventId= req.body.eventId;
    const pool = await poolPromise;
    try{
        const result = await pool.request()
        .input("eventId",sql.Int,eventId)
        .query(`SELECT Genre FROM project.EventGenre WHERE EventID = @eventId`);
        if(result.recordset.length > 0){
            let genres = [];
            for(let i = 0;i <result.recordset.length;i++){
                genres.push(result.recordset[i].Genre);
            }
            return {genres};
        }


    }
    catch(error){
        logger.log(error.message);
        return next(createInternalServerError());

    }
}


const getArtistEvents = async(req,res,next)=>{
    const artistId =req.body.id ;
  

       
    let result;
    const pool = await poolPromise;
      try{
         result = await pool.request()
         .input('artistId',sql.Int,artistId)
                .query(`SELECT project.Event.ID,ArtistID,Name,Sold,Available,Description,Room,Poster,Price,Capacity,Threshold,[Start],[End],vicinity,url,PriceID FROM project.Event 
                INNER JOIN project.EventLocation ON project.Event.ID = project.EventLocation.EventID WHERE project.Event.Deleted = 0
                AND project.Event.ArtistID = @artistId ORDER BY Start DESC;`);   
        }
        catch(error) {
            logger.log(error.message);
            return next(createInternalServerError());
        }    
        let events=[]
        if (result.recordset.length > 0){
        for(let j = 0; j< result.recordset.length;j++){

                if(result.recordset[j].Poster){
                result.recordset[j].Poster =  await generateImageUrl(result.recordset[j].Poster);
                }
                getDates(result,j)
                
                req.body.eventId = result.recordset[j].ID;
                const genres = await getGenres(req,res,next);
                if(res.headersSent) return;
                if(genres){
                    result.recordset[j].genres = genres.genres;
                }
            events.push(result.recordset[j]);
        }
        console.log(events);
       }
       return res.status(200).json({events});




}
const filterEvents = async(req,res,next)=>{
    const page = parseInt(req.query.page, 10) || 1;
    console.log(page,'pageNumber');
    //filter by event name
    const{filter} = req.body;
    const{FromDate,ToDate,artistName,eventName,location,genres,free} = filter;
    let lat,long;
    lat = location?.latitude || 0 ;
    long = location?.longitude || 0 ;
    console.log(lat,long,'lat long',genres);
     const name = artistName.split('').join('%');
     const event =  eventName.split('').join('%');
     var fromDate,toDate;
     if(FromDate){
        const dateObject = new Date(FromDate);   
        var fromDate = new Date(dateObject.getFullYear(),dateObject.getMonth(),dateObject.getDate());
     }
     if(ToDate){
        const dateEnd = new Date(ToDate);
        var toDate = new Date(dateEnd.getFullYear(),dateEnd.getMonth(),dateEnd.getDate());
     }
     console.log(filter);

     let genresParam = genres.join(',');
     if(genres == undefined || genres.length == 0){
        genresParam = null;
     }
    //  console.log(genresParam,'genres param');
     const offset = (page - 1) * 15;
     console.log(toDate,fromDate,'dates')

       
         let result = [];
    const pool = await poolPromise;
      try{
           const tsql = ` SELECT
                e.ID           AS EventID,
                e.Name         AS EventName,
                a.Name         AS ArtistName,
                e.Deleted,
                e.Description,
                e.ArtistID,
                e.Poster,
                e.Price,
                e.Available,
                e.[Start],
                e.[End],
                e.[Room],
                (
                    SELECT STRING_AGG(eg.Genre, ', ')
                    FROM project.EventGenre AS eg
                    WHERE eg.EventID = e.ID
                ) AS Genres,
                el.Lat,
                el.Lng,
                el.vicinity,
                el.url,
                e.PriceID,
                2 * 6371 * ASIN(
                    SQRT(
                    POWER(SIN(RADIANS((@lat - el.Lat) / 2)), 2) +
                    COS(RADIANS(@lat)) * COS(RADIANS(el.Lat)) *
                    POWER(SIN(RADIANS((@long - el.Lng) / 2)), 2)
                    )
                ) AS distance
                FROM project.Event AS e
                JOIN project.Artists AS a
                ON e.ArtistID = a.ID
                JOIN project.EventLocation AS el
                ON el.EventID = e.ID
                WHERE
                    (@nameParam     IS NULL OR a.Name  LIKE CONCAT('%', @nameParam,  '%'))
                AND (@eventParam    IS NULL OR e.Name  LIKE CONCAT('%', @eventParam, '%'))
                AND (@fromDateParam IS NULL OR e.[Start] >= @fromDateParam)
                AND (@toDateParam   IS NULL OR e.[Start] <= @toDateParam)
                
                AND (
                    @genresParam IS NULL OR EXISTS (
                        SELECT 1 FROM project.EventGenre eg
                        WHERE eg.EventID = e.ID
                        AND eg.Genre IN (SELECT value FROM STRING_SPLIT(@genresParam, ','))
                    )
                )
                AND (@free IS NULL OR e.Price = 0)
                ORDER BY
                distance,
                e.ID 
                OFFSET @offset ROWS
                FETCH NEXT @pageSize ROWS ONLY;
            `;

   result = await pool.request()
    .input('nameParam',     sql.NVarChar,  name)
    .input('eventParam',    sql.NVarChar,  event)
    .input('fromDateParam', sql.DateTime,  fromDate)
    .input('toDateParam',   sql.DateTime,  toDate)
    .input('lat',           sql.Float,     lat)
    .input('long',          sql.Float,     long)
    .input('offset',        sql.Int,       offset)
    .input('pageSize',      sql.Int,       15)
    .input('genresParam',   sql.NVarChar,  genresParam)
    .input('free',         sql.Int,      free)

    .query(tsql);
      }
      catch(error){
        logger.log(error.message);
        return next(createInternalServerError());
      }
     let events=[]
        if (result.recordset.length > 0){
        for(let j = 0; j< result.recordset.length;j++){
               console.log(result.recordset[j].Genres, typeof(result.recordset[j].Genres));
               result.recordset[j].genres=  result.recordset[j].Genres?.split(",")
               if(result.recordset[j].Genres == null){
                result.recordset[j].genres = [];
               }
                if(result.recordset[j].Poster){
                result.recordset[j].Poster =  await generateImageUrl(result.recordset[j].Poster);
                }
                getDates(result,j)
                // const genres = await getGenres(req,res,next);
                if(res.headersSent) return;
                // if(genres){
                //     console.log(genres,'genres');
                //     result.recordset[j].genres = genres.genres;
                // }
                result.recordset[j].ID = result.recordset[j].EventID;
                result.recordset[j].Name = result.recordset[j].EventName;
            events.push(result.recordset[j]);
        }
       }
    //   console.log(events);
    res.status(200).send({events});
}

const getUserEvents = async(req,res,next)=>{
    const userId =req.user.id ;
  
    let result;
    const pool = await poolPromise;
      try{
         result = await pool.request()
         .input('userId',sql.Int,userId)
                .query(`SELECT project.Event.ID,ArtistID, UserID,Name,Description,Room,project.Event.Deleted,Poster,[Start],[End],
                    vicinity,url
                    FROM project.EventAttendees
                    JOIN project.Event ON project.EventAttendees.EventID = project.Event.ID 
                    JOIN project.EventLocation ON project.Event.ID = project.EventLocation.EventID 
                     WHERE UserID = @userId 
                     GROUP BY UserID,project.Event.ID,ArtistID,Name,Description,Room,
                     project.Event.Deleted,Poster,[Start],[End],vicinity,url
                     ORDER BY Start DESC;`);   
        }
        catch(error) {
            logger.log(error.message);
            return next(createInternalServerError());
        }    
        let events=[]
        if (result.recordset.length > 0){
        for(let j = 0; j< result.recordset.length;j++){

                if(result.recordset[j].Poster){
                result.recordset[j].Poster =  await generateImageUrl(result.recordset[j].Poster);
                }
               getDates(result,j);
                req.body.eventId = result.recordset[j].ID;
                const genres = await getGenres(req,res,next);
                if(res.headersSent) return;
                if(genres){
                    result.recordset[j].genres = genres.genres;
                }
            events.push(result.recordset[j]);
        }
       }
       return res.status(200).json({events});
}

const FollowArtist = async(req,res,next)=>{

    const userId = req.user.id;
    const artistId = req.params['artistId'];


    const pool = await poolPromise;
        try{
    const query = `INSERT INTO project.ArtistFollowers (UserID,ArtistID) VALUES(@userId,@artistId)`
        await pool.request()
        .input('userId',userId)
        .input('artistId',artistId)
        .query(query);   
        }
        catch(error){
            logger.log(error.message);
            return next(createInternalServerError());
        }  
        return res.status(200).send();
    }

const unFollowArtist = async(req,res,next)=>{

    const userId = req.user.id;
    const artistId = req.params['artistId'];

    const pool = await poolPromise;
        try{
    const query = `DELETE FROM  project.ArtistFollowers WHERE userId =@userId and artistId = @artistId`
        await pool.request()
        .input('userId',userId)
        .input('artistId',artistId)
        .query(query);   
        }
        catch(error){
            logger.log(error.message);
            return next(createInternalServerError());
        }  
        return res.status(200).send();
    }

const isFollowing = async(req,res,next) =>{

    const userId = req.user.id;
    const artistId = req.params['artistId'];


    const pool = await poolPromise;
        try{
    const query = `SELECT ID  FROM project.ArtistFollowers WHERE UserID =@userId and ArtistID = @artistId`
      const result =   await pool.request()
        .input('userId',userId)
        .input('artistId',artistId)
        .query(query);   

        if(result.recordset.length>0){
            return res.status(200).json({following:'true'})
        }
        else{
            return res.status(200).json({});
        }

        }
        catch(error){
            logger.log(error.message);
            return next(createInternalServerError());
        }  
    }

const getUserArtists = async(req,res,next)=>{
    const userId = req.user.id;
    let result;
    const pool = await poolPromise;
      try{
         result = await pool.request()
                .input('userId',sql.Int,userId)
                .query(`SELECT project.Artists.ID, project.Artists.Name,ProfilePicture,Biography,City,Country,[State] FROM project.Artists 
                JOIN project.ArtistFollowers ON project.ArtistFollowers.ArtistID = project.Artists.ID WHERE UserID = @userId`);   
        }
        catch(error) {
            logger.log(error.message);
            return next(createInternalServerError());
        }  
        let artists =[];
        for(let i = 0;i<result.recordset.length;i++){
            if(result.recordset[i].ProfilePicture){
                result.recordset[i].ProfilePicture = await generateImageUrl(result.recordset[i].ProfilePicture)
            }
            artists.push(result.recordset[i]);
        }
        return res.status(200).send({artists:artists});
}
const getNotifications = async(req,res,next)=>{

    const userId = req.user.id;


    const pool = await poolPromise;
        try{
    const query = `SELECT *  FROM project.Notifications
            JOIN project.UserNotifications ON project.Notifications.ID = project.UserNotifications.NotificationId
             WHERE UserId =@userId `
      const result =   await pool.request()
        .input('userId',userId)    
        .query(query);
        let notifications = [];   
                for( let i = 0;i< result.recordset.length;i++){
                    notifications.push(result.recordset[i]);
                }

       
            return res.status(200).json({notifications});
        

        }
        catch(error){
            logger.log(error.message);
            return next(createInternalServerError());
        }

}



module.exports = {getNotifications,getEvents,getArtists,getArtist,getArtistEvents,filterEvents,getUserEvents, 
            getUserArtists,FollowArtist,unFollowArtist,isFollowing}

