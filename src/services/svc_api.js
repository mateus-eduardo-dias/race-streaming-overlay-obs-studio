import db from '../config/db.js'

export default {
    async connect() {
        return await db.connect()
    },

    async getGrid(client) {
        try {
            const r = await client.query('SELECT g.position AS pos, d.firstname, d.lastname, t.name AS team, t.color FROM myschema.grid g JOIN myschema.drivers d ON g.driver_id = d.id JOIN myschema.teams t ON d.team_id = t.id ORDER BY g.position DESC')
            return {'status': true, 'response': {rowCount: r.rowCount, rows: r.rows}}
        } catch (err) {
            return {'status': false}
        }
    }
}