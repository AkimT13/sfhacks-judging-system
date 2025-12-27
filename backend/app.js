import express from "express";



const app = new express();
//middlware
app.use(express.json());

app.use(cors())


app.post("/blah", (req,res)=>{

  console.log(blah);

  res.status(200).send("okkk");




});


app.listen(3001, ()=>{
  console.log("Server running on 3001");

})



