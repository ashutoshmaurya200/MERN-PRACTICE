const express=require("express")
const cors=require("cors")
const db=require("./dbConfig")

const app=express()

app.use(express.json())
app.use(cors())



app.post("/addStudent",(req,res)=>{
    const {name,age,course,date}=req.body
    db.query("insert into student(name,age,course,date) values (?,?,?,?)",[name,age,course,date],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"student has been saved"})
    })
})

app.get("/getAllStudent",(req,res)=>{
    db.query("select * from student",(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
})

app.get("/searchById/:id",(req,res)=>{
    const {id}=req.params
    db.query("select * from student where id=?",[id],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })

})

app.delete("/deleteByName/:name",(req,res)=>{
    const {name}=req.params
    db.query("delete from student where name=?",[name],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"the student is deleted"})
    })
})

app.put("/updatebyId/:id",(req,res)=>{
    const {name,age,course,date}=req.body
    const {id}=req.params
    db.query("update student set name=?,age=?,course=?,date=? where id=?",[name,age,course,date,id],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"the student is update"},data)

    })
})


app.listen(9005,()=>console.log("server started"))
