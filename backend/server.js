const express = require("express");
const exios = require("exios");
const cors = require("cors")

//instância
const app=express();
//porta
const port = 5000;
//url da api do pokemon
const API_URL =" https://pokeapi.co/api/v2";

//Middleware
app.use(cors());
app.use(express.json());


app.listen(port,()=>{
    console.log(`Servidor rodando em http://localhost:${port}`)
})
 