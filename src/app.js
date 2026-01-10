const express = require("express");
const connectDB = require("./config/database");
const User = require("./models/user");

const app = express();

app.use(express.json()); // IMPORTANT

app.post("/signup", async (req, res) => {
  // console.log(req.body)
  try {
    const user = new User(req.body);

    await user.save();

    res.send("User added successfully");
  } catch (err) {
    res.status(500).send("Error: " + err.message);
  }
});

connectDB()
  .then(() => {
    console.log("DB connected successfully");
    app.listen(3000, () => {
      console.log("Server started on port 3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed: " + err.message);
  });


// app.use("/user",(req,res,next)=>{
//     console.log("1st response")
//     // res.send("1st response")
//     next()
//     res.send("1st response")
//     },(req,res)=>{
//         console.log("2nd response")
//         res.send("2nd response")
//     })

// app.get("/user",(req,res)=>{
//     res.send({firstname:"sreelekha",lastname:"Gundlapudi"})
// })

// app.post("/user",(req,res)=>{
//     console.log(req.body)
//     res.send("data posted succesfully")
// })

// app.delete("/user",(req,res)=>{
//     console.log(req.body)
//     res.send("data deleted succesfully")
// })

// app.use("/test", (req, res) => {
//     res.send("Hello from test server")
// })

// app.use("/", (req, res) => {
//     res.send("Hello from server123")
// })


