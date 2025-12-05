const express=require("express")
const cors=require("cors")
const db = require("./dbConfig")

const app=express()

app.use(express.json())
app.use(cors())

app.post("/addBook",(req,res)=>{
    const {title,author,genre,pulishyear}=req.body

    db.query("insert into book(title ,author ,genre,pulishyear) values (?,?,?,?)",[title,author,genre,pulishyear],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"the book is saved:"})
    })
})


app.get("/getAllBook",(req,res)=>{
    db.query("select * from book",(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)

    })
})

app.get("/getBookByTitle/:title",(req,res)=>{
    const {title}=req.params
    db.query("select * from Book where title =?",[title],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json(data)
    })
}) 

app.delete("/deleteBookById/:id",(req,res)=>{
    const {id} =req.params
    db.query("delete from Book where id=?",[id],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"the book is deleted "})
    })
})

app.put("/updateBookById/:id",(req,res)=>{
    const {title,author,genre,pulishyear}=req.body
    const {id}=req.params
    db.query("update book set title=?,author=?,genre=?,pulishyear=? where id = ?",[title,author,genre,pulishyear,id],(err,data)=>{
        if(err){
            return res.json(err)
        }
        return res.json({message:"the book is updated"},data)
    })
})


app.listen(9001,()=>console.log("Server Started"))

