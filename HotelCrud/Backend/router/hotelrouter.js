const express = require("express");
const router = express.Router();
const hotelcontroller = require("../controller/hotelcontroller");

router.get("/hotel",hotelcontroller.getAllHotels);
router.get("/hotel/:id",hotelcontroller.getHotelById);
router.post("/hotel",hotelcontroller.addHotel);
router.delete("/hotel/:id",hotelcontroller.deleteHotel);
router.put("/hotel/:id",hotelcontroller.updateHotel);

module.exports=router;