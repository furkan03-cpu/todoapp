const express = require('express');
const mongoose = require('mongoose');
require("dotenv/config");

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

const todoRoutes = require('./routes/todo');
app.use('/', todoRoutes);
 
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected Mongo DB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
})();

app.listen(3000,() =>console.log('listening port on 3000'));
