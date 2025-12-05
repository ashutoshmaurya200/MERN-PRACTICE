const express = require("express");
const app = express();
const cors = require("cors");
const router = require("./router/hotelrouter");


app.use(cors(), express.json());
app.use("/",router);


app.listen(8085, ()=>console.log("Running At 8085!"));