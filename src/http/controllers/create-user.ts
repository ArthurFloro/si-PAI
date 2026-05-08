import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { setupKnex } from '../../database/database.js'
import { CreateUserService } from '../../services/create-user-service.js'

export async function createUser(request: FastifyRequest, reply: FastifyReply) {
  const createUserBodySchema = z.object({
    name: z.string(),
    password: z.string().min(6),
    role: z.enum(['admin', 'mensalista', 'diarista']).optional(),
  })

  const { name, password, role } = createUserBodySchema.parse(request.body)

  const createUserService = new CreateUserService(setupKnex)

  try {
    const { user } = await createUserService.execute({
      name,
      password,
      role,
    })

    return reply.status(201).send({ user })
  } catch (error: any) {
    if (error.message === 'Usuário com este nome já existe.') {
      return reply.status(409).send({ message: error.message })
    }
    throw error
  }
}
