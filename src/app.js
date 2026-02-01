const express= require('express')
const app= express();

const notes= [];
app.use(express.json())
app.post("/notes",(req,res)=>{
    notes.push(req.body);

    // console.log(notes)

    res.send("notes created successfully")
})

app.get("/notes",(req,res)=>{
    res.status(200).json({"message":"notes created succesfully",
        "notes":notes
    })
})

app.delete("/notes/:index",(req,res)=>{

    var index= req.params.index;

    delete notes [index]

    res.status(200).json({
        "message":"notes deleted successfully"
    })
});

module.exports=app