import type { FastifyInstance } from 'fastify'
import { authenticate } from '../controllers/authenticate.js'

export async function usersRoutes(app: FastifyInstance) {
  app.post('/sessions', authenticate)
}
