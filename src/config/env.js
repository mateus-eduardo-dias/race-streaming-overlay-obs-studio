import dotenv from 'dotenv'
dotenv.config()

export default {
    OBS_WEBSOCKET_URL: process.env.OBS_WEBSOCKET_URL,
    OBS_WEBSOCKET_PASS: process.env.OBS_WEBSOCKET_PASS,
    OBS_SCENE: process.env.OBS_SCENE,
    DB_CONNECTION_STRING: process.env.DB_CONNECTION_STRING
}