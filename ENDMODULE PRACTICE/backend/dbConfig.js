const msql =require("mysql2");


const db = msql.createConnection({
    host:"localhost",
    user:"root",
    password:"tiger400",
    database:"endWBT"
});

module.exports=db;