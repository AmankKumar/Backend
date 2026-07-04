const express = require("express") // require  express for creating server

//call express means server instance create karna

const app = express()

app.get("/", (req, res)=>{
    res.send("hello World")
   
})

app.get("/about", (req, res)=>{
    res.send("Hello ji")
})

app.get("/home", (req, res)=>{
    res.send("hii")
})

app.listen(3000) // server is going to be start
