const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const dns=require('dns')
dns.setServers(['8.8.8.8','1.1.1.1'])
require('dotenv').config()

const PORT =process.env.PORT
const app = express()
app.listen(PORT)
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB connected"))
.catch((e)=>console.log(e))

// const database=mongoose.model("datab",
//   {
//      id:{type:Number,unique:true},
//      name:{type:String},
//      email:String,
//      password:String,
//      mobilenumber:Number,
//      district:String,
//      state:String,
//      age:Number,
//      marks:Number
// }
// )

  app.use(express.json())

// app.post('/database_values',(req,res)=>{
//   const dbvalue=database.create(req.body)
//   res.json(dbvalue)
//   console.log(req.body)
// })

// app.get('/add/:id',async(req, res)=>{
//   const users = await database.findOne({id:req.params.id})
//   res.send(users)
// })

const db = mongoose.model("products", {
  pid: { type: Number, unique: true },
  pname: { type: String },
  pprice: Number
});

app.post('/add_product', async (req, res) => {
  const product = await db.create(req.body);
  res.json(product);
});


app.get('/add_product', async (req, res) => {
  const users = await db.find();
  res.send(users);
});


app.get('/add_product/:pid', async (req, res) => {
  const product = await db.findOne({ pid: req.params.pid });
  res.send(product);
});

app.put('/add_product/:pid', async (req, res) => {
  const update = await db.findOneAndUpdate(
    { pid: req.params.pid },
    req.body,
    { new: true }
  );
  res.send(update);
});

app.delete('/add_product/:pid', async (req, res) => {
  const deleteprod = await db.findOneAndDelete({ pid: req.params.pid });
  res.send(deleteprod);
});


// const Productschema =new mongoose.Schema({
//   id:Number,
//   name:String,
//   price:Number,
//   status:String
// })

// const Product = mongoose.model("Product",Productschema)

// app.post('/datapost',(req,res)=>{
//   const postdata=Product.create(req.body)
// })

// app.get('/datapost',async(req,res)=>{
//   const prod=await Product.find()
//   res.send(prod)
// })

//  app.get('/datapost/:id',async(req, res)=>{
//   const getdata=await Product.findOne({id:req.params.id})
//   res.send(getdata)
// })

// app.put('/datapost/:id',async(req, res)=>{
//   const putdata=await Product.findOneAndUpdate(
//     {id:req.params.id},
//     req.body,
//     {new:true}
//   )
//   res.send(putdata)
// })

// app.delete('/datapost/:id',async(req, res)=>{
//   const deletedata=await Product.findOneAndDelete({id:req.params.id})
//   res.send(deletedata)
// })

