import express from "express"
import env from "../config/env.js"
import controller from "../controllers/api.js"
const router = express.Router()

router.get('/', (req, res) => {
    res.render('f1', { webSocketInfo : {url:env.OBS_WEBSOCKET_URL, password:env.OBS_WEBSOCKET_PASS}, OBS_SCENE: env.OBS_SCENE})
})

router.get('/api/grid', controller.getGrid)

export default router