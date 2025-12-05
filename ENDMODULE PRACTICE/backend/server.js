
const express =require("express")
const cors=require("cors")
const db=require("./dbConfig")
const app =express()

app.use(express.json())
 app.use(cors())

 app.post("/addVehicle" ,(req,res)=>{
    const{name,price,model,regdate}=req.body

    db.query("Insert into vehicle(name,price,model,regdate) values(?,?,?,?)",[name,price,model,regdate],(err,data)=>{
        if(err){
            return res.json(err)
        }

        return res.json({message:"your vehicle is saved"},data)
    })
 })


 app.get("/getVehicle",(req,res)=>{
    db.query("select * from vehicle",(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
 })

 app.get("/searchbyname/:name",(req,res)=>{
    const {name}=req.params

    db.query("select * from Vehicle where name = ?",[name],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
 })


 app.delete("/deleteByName/:name",(req,res)=>{
    const {name}=req.params
    db.query("Delete from Vehicle where name =?",[name],(err,data)=>{
        if(err){
           return res.json(err)
        }
        return res.json({message:"the vehicle is deleted"})
        
    })

 })

 app.put("/updateVehicle",(req,resp)=>{
    const {name,price,model,regdate}=req.body

    db.query("update vehicle set name =? ,price=?, model=? ,regdate=?",[name,price,model,regdate],(err,date)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
 })

 app.listen(9080)