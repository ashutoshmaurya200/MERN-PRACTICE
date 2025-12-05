//expree+cors+db 3 things

const express=require("express")
const cors=require("cors")
const db=require("./database/db")

const app=express()

app.use(express.json())

app.use(cors())

//Add Vehicle

app.post("/addvehicle",(req,res)=>{
    const {name,price,model,regdate}=req.body//destructuring

   // db.query("QUERY", (err, data) => {
    db.query("Insert into vehicle(name,price,model,regdate) values(?,?,?,?)",[name,price,model,regdate],
        (err,data)=>{
            if(err) {
                return res.json(err)
            }
           return res.json({message:"Ye le Tera Vehicle Added"},data)

        }
    )
})

//Get all Vehicles
app.get("/getallvehicle",(req,res)=>{
    db.query("select * from vehicle",(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
})


//Delete Vehicle By Id
app.delete("/deletevehicle/:id",(req,res)=>{
    const{id}=req.params
    db.query("Delete from vehicle where id=?",[id],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"Vehicle Uda diya"})
    })
})

//Search by name

app.get("/searchvehicle/:name",(req,res)=>{
    const {name}=req.params
    db.query("select * from vehicle where name=?",[name],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
})

//Update Vehicle By Id

app.put("/vehicleupdate/:id",(req,res)=>{
    const{name,price,model,regdate}=req.body
    const{id}=req.params

    db.query("update vehicle set name=?,price=?,model=?,regdate=? where id=?",[name,price,model,regdate,id],(err,data)=>{
        if(err){
            return res.json(err)
        }
       return res.json({message:"Vehicle Updated"})

    })
})

app.listen(9090,()=>console.log("Server started at 9090"))


