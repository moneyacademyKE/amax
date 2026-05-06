import { Hono } from 'hono'
import api from './api'

const app = new Hono()

app.route('/api', api)

app.get('/', (c) => {
  return c.text('Accountability Agent API is running.')
})

export default app
