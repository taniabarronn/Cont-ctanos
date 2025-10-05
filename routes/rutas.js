import {Router} from "express" 
const router = Router()

router.get("/",(req,res) => {
	res.render("home")
})
router.get("/info",(req,res)=> {
	res.send("Estas en información")
})

router.get("/contacto", (req, res) => {
	res.send("Contáctanos")
})

export default router