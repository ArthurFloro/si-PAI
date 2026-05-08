import type { FastifyReply, FastifyRequest } from 'fastify'
import { setupKnex } from '../../database/database.js'
import { FetchUsersService } from '../../services/fetch-users-service.js'

export async function fetchUsers(request: FastifyRequest, reply: FastifyReply) {
  const fetchUsersService = new FetchUsersService(setupKnex)

  const { users } = await fetchUsersService.execute()

  return reply.status(200).send({ users })
}
