    // server/index.js
const express = require('express');
const app = express();
const port = 5000;
const cors = require("cors");
const cookieParser = require('cookie-parser');

require('dotenv').config();


//import routers
const authRouter = require('./routes/authRoutes')
const updateRouter = require('./routes/updateRoutes');
const imageRouter = require('./routes/imageRoutes');
const eventRouter = require('./routes/eventRoutes');
const dashboardRouter = require('./routes/dashboardRoutes');
const stripeRouter = require('./routes/stripeRoutes');
const ticketRouter = require('./routes/ticketRoutes');

//middleware
const errorHandlerMiddleware = require('./middleware/errorHandler')
const sessionMiddleware = require('./middleware/sessions');
const logger = require('./logger');


const multer = require('multer');
const fileFilter = require('./middleware/fileFilter');
const ejs = require('ejs');
const path = require('path');



const upload = multer({
  fileFilter,
  limits:{fileSize:10 * 1024 * 1024}
})


    const corsOptions = {
        origin : ["http://localhost:5173"],
    };

    app.use(cors(corsOptions));
    app.use(express.json());


    // const sql = require('mssql');



    app.set('view engine', 'ejs');

    app.set('views', path.join(__dirname, 'emailTemplates'));

       // Middleware to log HTTP requests
      app.use((req, res, next) => {
        logger.http(`${req.method} ${req.url}`);
        next();

      });

   
    app.use("/api/v1/tickets",ticketRouter);

    app.use(cookieParser());


    app.use("/api/v1/auth", authRouter);

    app.use(sessionMiddleware);
    app.use("/api/v1/update",updateRouter);
    app.use("/api/v1/images",imageRouter);
    app.use("/api/v1/events",eventRouter);
    app.use('/api/v1/dashboard',dashboardRouter);
    app.use('/api/v1/stripe',stripeRouter);

    app.use(errorHandlerMiddleware);


    app.use((err, req, res, next) => {
      logger.error(err.stack || err.message || err);
      res.status(500).json({ error: "Something went wrong!" });
    });



// const poolPromise = require('./db/database'); // Ensure this is correctly set up

app.use(errorHandlerMiddleware);
    app.use((req, res, next) => {
    res.status(404).json({ error: "Route not found" });
});




    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });