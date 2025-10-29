import express from "express"
const router = express.Router()

router.get("/",(req,res)=>{
    res.send("Mostrando todos los diarios")
})

router.post("/",(req,res)=>{
    res.send("Diario guardado!")
})

export default router


// QUede en el minuto 20 del vidio
//https://www.youtube.com/watch?v=ZpY5KdGQvwI