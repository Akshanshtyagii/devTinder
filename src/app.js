const express=require("express");
const app=express();


app.get("/",(req,res)=>{
    res.send("Hello from Express server");
});

app.use("/test",(req,res)=>{
    res.send("test route");
});

app.use("/hello",(req,res)=>{
    res.send("Hello hello hello");
});

app.listen(7777,()=>{
    console.log("server is listening at port 7777");
});