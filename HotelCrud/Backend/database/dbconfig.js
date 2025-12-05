const mysql = require("mysql2");

const db = mysql.createConnection({
    host:"localhost",
    user:"root123",
    password:"tiger400",
    database:"hotelcrudreactdb"
});

db.connect((err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("Database Connected!");
    }
});


module.exports=db;