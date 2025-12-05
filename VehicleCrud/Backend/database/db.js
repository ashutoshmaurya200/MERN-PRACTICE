const mysql=require("mysql2")

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"root123",
    database:"vehicleCrud"
})

module.exports=db

//JavaScript me har ek file module hota h 
//"Is file se ye db object bahar bhej do."