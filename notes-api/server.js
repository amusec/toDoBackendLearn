const express = require("express")
const {randomUUID} = require("crypto")
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
let notes = []

app.get("/notes",(req,res)=>{
    res.json(notes);
})

app.post("/notes", (req,res) =>{
    const {text,completed} = req.body;
    if(!text || completed === undefined){
        return res.status(400).json({"error":"Please provide a valid todo task"})
    }
    const newNote = {
        "id":randomUUID(),
        "content":{
            "text":text,
            "completed":completed
        }
    }
    notes.push(newNote);
    
    return res.status(201).json(newNote);
})

app.put("/notes/:id",(req,res)=>{
    const {id} = req.params;
    const {text,completed} = req.body;
    
    const note = notes.find(n => n.id === id);
    
    if(!note){
        return res.status(404).json({"error":"Notes not found!"})
    }
    
    note.content = {
        text,
        completed
    }
    
    res.json(note);
});


app.delete("/notes/:id",(req,res)=>{
    const {id} = req.params;
    const index = notes.findIndex(n => n.id === id);
    
    if(index === -1){
        return res.status(404).json({"error":"Notes not found!"})
    }
    
    
    const deletedNotes = notes.splice(index,1);
    
    res.json({
        "message":"Deleted Successfully",
        "note":deletedNotes[0]
    });
    
});




app.listen(3000,()=>{
    console.log("App Server running on port http://localhost:3000");
})