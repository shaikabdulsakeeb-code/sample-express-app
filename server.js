var express = require("express");
var app = express();
var bodyParser = require("body-parser")
var fs = require("fs")
app.use(bodyParser.urlencoded())
app.use(bodyParser.json())
app.listen(7777, () => {
    console.log("Server connected and running on port 7777")
});
app.use(express.static("public"));
app.get("/add/:x/:y", (req, res) => {
    res.send((+req.params.x) + (+req.params.y))
})
function readData() {
    let data = fs.readFileSync("db.json", "utf-8");
    // console.log(data)
    return JSON.parse(data);
}
function writeData(data) {
    fs.writeFileSync("db.json", JSON.stringify(data))
}
app.post("/todos", (req, res) => {
    var newTodo = req.body.newTodo;
    let data = readData()
    data.todos.push(newTodo)
    writeData(data)
    res.send({ msg: "New todo added" })
})
app.get("/todos", (req, res) => {
    var data = readData()
    res.send(data)
})
app.post("/todos/:i", (req, res) => {
    var idx = +req.params.i;
    let data = readData()
    data.todos.splice(idx, 1);
    writeData(data)
    res.send({message:"Todo deleted"})
})
//ticket app code
app.get("/",(req,res)=>{
    res.sendFile(__dirname+"/public/TicketForm.html")
})
app.post("/addticket",(req,res)=>{
    let newticket=req.body;
    let data=readData()
    data.Tickets.push(newticket)
    writeData(data)
    res.send({message:"Ticket added"})
})
app.get("/getTickets",(req,res)=>{
    let data=readData()
    res.send(data.Tickets)
})
app.post("/deleteticket",(req,res)=>{
     let idx=req.body.index;
    let data=readData() 
    data.Tickets.splice(idx,1);
    writeData(data)
    res.send({message:"Ticket deleted"})
})
app.post("/updatestage",(req,res)=>{
    let idx=req.body.index;
    let data=readData() 
    data.Tickets[idx].stage="Processing...";
    data.Tickets[idx].status="Pending";
    writeData(data)
    res.send({message:"Stage updated"})
})
app.post("/ticketcompleted",(req,res)=>{
    let idx=req.body.index;
    let data=readData() 
    data.Tickets[idx].stage="Resolved";
    data.Tickets[idx].status="Completed";
    writeData(data)
    res.send({message:"Ticket Completed"})
})