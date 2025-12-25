import express from "express"
import env from "../config/env.js"
const router = express.Router()

router.get('/', (req, res) => {
    res.render('test', { webSocketInfo : {url:env.OBS_WEBSOCKET_URL, password:env.OBS_WEBSOCKET_PASS}})
})

export default router