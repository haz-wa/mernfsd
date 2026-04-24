//import 
const express = require ('express')
require("./connection")
var stumodel=require("./model/student")
var cors =require('cors')

const app = express()


app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World')
})

//trial api
app.get('/t', (req, res) => {
  res.send('This is trial API')
})
//add api
app.post("/add",(req,res)=>{
    stumodel(req.body).save()
    res.send(('data added'))
})





//view
app.get("/view",async(req,res)=>{
    var data=await stumodel.find()
    res.send(data)
})

//edit api
app.put("/edit/:id", async(req, res) => {
    await stumodel.findByIdAndUpdate(req.params.id, req.body)
    res.send('Student updated ')
})

//delete Api
app.delete("/remove/:id", async(req, res) => {
    await stumodel.findByIdAndDelete(req.params.id, req.body)
    res.send('Data deleted')
})  



app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})