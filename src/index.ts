import express from "express"

import diariosRouter from "./routes/diarios"

const app = express()

app.use(express.json())

const PORT = 3000

app.get("/ping",(req,res)=>{
    console.log("Alguien esta pingueando!")
    res.send("pong")
})

app.use("/api/diarios",diariosRouter)

app.listen(PORT,()=>{
    console.log(`El servidor esta corriendo en el puerto ${PORT}`)
})