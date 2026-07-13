const express = require('express')
const app = express()
const port = 3000
/*
app.get("/",(req,res) =>{
    res.send("Hello World!!")
})
app.get("/thailand",(req,res) =>{
    res.send("hello Thailand!!")
})
*/
var data1 = "Japan"
var data2 = [
    {name : "โนบิตะ", desc : "ใส่แว่น"},
    {name : "โดเรมอน", desc : "หุ่นแมว"},
    {name : "ไจแอนส์", desc : "แกล้งเพื่อน"},
]
app.set('view engine','ejs')
app.get("/",(req,res) =>{
    res.render('home',{country : data1,actor : data2})
})
app.listen(port,() =>{
    console.log("server on port",port)
})