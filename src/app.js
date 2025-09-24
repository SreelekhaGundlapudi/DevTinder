const express = require("express")

const app = express()

app.use("/test", (req, res) => {
    res.send("Hello from test server")
})

app.use("/", (req, res) => {
    res.send("Hello from server123")
})


app.listen(3000, ()=>{
    console.log("server started successfully on port3000")
})