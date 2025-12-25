import service from '../services/svc_api.js'

export default {
    async getGrid(req, res, next) {
        const client = await service.connect()
        const request = await service.getGrid(client)
        client.release()
        if (!request.status) {
            res.status(500).send()
            return;
        }
        res.send(request.response);
    }
}