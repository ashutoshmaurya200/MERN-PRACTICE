const mysql =require("mysql2")

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"tiger400",
    database:"endwbt"
})

module.exports=db;