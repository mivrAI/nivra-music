// import dotenv file
require('dotenv').config();

// import express
const express = require('express');

// import cors
const cors = require('cors');

// import routes
const route = require('./routes');

//spotify route file
const spotifyRoute = require('./spotifyRoute'); 

// import connectDB file
require('./databaseConnection');

// create server
const nivraMusicServer = express();

// middlewares
nivraMusicServer.use(cors());
nivraMusicServer.use(express.json());
nivraMusicServer.use(route);
nivraMusicServer.use('/spotify', spotifyRoute);

// create port
const PORT = process.env.PORT || 4000;

// listen to server
nivraMusicServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// export server
module.exports = nivraMusicServer;