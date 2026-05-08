import type { FastifyInstance } from 'fastify'
import { authenticate } from '../controllers/authenticate.js'
import { createUser } from '../controllers/create-user.js'
import { fetchUsers } from '../controllers/fetch-users.js'
import { verifyJWT } from '../../middlewares/verify-jwt.js'

export async function usersRoutes(app: FastifyInstance) {
  app.post('/users', createUser)
  app.get('/users', { onRequest: [verifyJWT] }, fetchUsers)

  app.post('/sessions', authenticate)
}
