// require("dotenv").config();
// const mongoose=require("mongoose");
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
// -----------
const mongoose = require("mongoose");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI )
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));