// import dotenv,express ,cors
// it help to load .env file into process.env by default(process is a global object so wecan use .env folders without importing )
require('dotenv').config()
const express = require('express')
const cors = require('cors')
const router = require('./routes/routing')
require('./config/db')

//server creation using express
const bookstoreServer = express()
//enable cors in express server
bookstoreServer.use(cors())
//add json parser to server
bookstoreServer.use(express.json())
//use router in server
bookstoreServer.use(router)
//creating port
const PORT = 3000

// server litening in that port
bookstoreServer.listen(PORT,()=>{
    console.log("Bookstore server started.... and waiting for client request!!!");
    
})

// resolve get reqst to http://localhost:3000/ using server
bookstoreServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>Bookstore server started.... and waiting for client request!!!
        </h1>`)
})