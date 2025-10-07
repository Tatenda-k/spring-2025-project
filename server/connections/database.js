// const sql = require('mssql');
require('dotenv').config();
var sql = require("mssql");


// const config = {
//   user: process.env.DB_USER, // RDS username
//   password: process.env.DB_PASS, // RDS password
//   server: 'localhost', // RDS endpoint
//   database: process.env.DB_NAME, // RDS database name
//   port: 1433, // SQL Server default port
//   options: {
//     encrypt: true, // Required for Azure, optional for AWS
//     trustServerCertificate: true // Set to false for production
//   }
// };

const config = {
  // user: 'SA',
  user: process.env.DB_USER,
    // password: 'Password123!',
    // password: 'Password
  // password : process.env.DB_PASSWORD,
    password: process.env.DB_LOCAL_PASSWORD,
    server: process.env.DB_SERVER_LOCAL, 
    // server: process.env.DB_SERVER, // Use 'localhost' for local SQL Server
    database: 'project',
    port: 1433,
    options: {
        encrypt: false, 
        trustServerCertificate: true,
        enableArithAbort:true,
    },
   
};

// Create a connection pool
const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log('Connected to the database');
    
    return pool;
  })
  .catch(err => {
    console.log(config.password,config.server);
    console.error('Database connection failed:', err.code,err.message);
    process.exit(1); // Exit if connection fails
  });

module.exports = poolPromise;

