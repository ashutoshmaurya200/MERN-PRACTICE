const express = require("express");
const db = require("../database/dbconfig");

exports.getAllHotels = (req,res) =>{
    db.query("SELECT * FROM HOTEL", (err, data)=>{
        if(err) return res.json(err);
        return res.json(data);
    });
};

exports.getHotelById = (req,res) =>{
    const { id } = req.params;
    db.query("SELECT * FROM HOTEL WHERE id = ?", [id], (err, data)=>{
        if(err) return res.json(err);
        return res.json(data);
    });
};

exports.addHotel = (req,res)=>{
    const { name, city, rating } = req.body;
    db.query("INSERT INTO HOTEL(name, city, rating) values(?,?,?)", [name, city, rating],(err, data)=>{
        if(err) return res.json(err);
        return res.json("Hotel Added!");
    });
};


exports.deleteHotel = (req,res)=>{
    const { id } = req.params;
    db.query("DELETE FROM HOTEL WHERE id = ?", [id],(err, data)=>{
        if(err) return res.json(err);
        return res.json("Hotel Deleted!");
    });
};


exports.updateHotel = (req,res)=>{
    const { name, city, rating } = req.body;
    const { id } = req.params;
    db.query("UPDATE HOTEL SET name=?, city=?, rating=? WHERE id = ?", [name, city, rating, id],(err, data)=>{
        if(err) return res.json(err);
        return res.json("Hotel Updated!");
    });
};