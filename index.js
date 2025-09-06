require("dotenv").config();

const express= require("express");

const app= express();

const morgan = require('morgan');

const logger = require('./utils/logger');

const connectDB=require('./config/db');

connectDB();
app.use(morgan('combined', {
  stream: {
    write: (message) => logger.info(message.trim())
  }
}));

app.get('/', (req, res) => {
  res.send('Hello World');
});


app.listen(process.env.PORT, function(err){
     if(err){
         logger.error("Connecton failed",err);
     }
     logger.info("Application Server is Succefully Connected");
})
