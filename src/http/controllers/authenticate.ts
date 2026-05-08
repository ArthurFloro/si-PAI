import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import bcrypt from 'bcryptjs'
import { setupKnex } from '../../database/database.js'

export async function authenticate(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const authenticateBodySchema = z.object({
    name: z.string(),
    password: z.string(),
  })

  const { name, password } = authenticateBodySchema.parse(request.body)

  const user = await setupKnex('users').where({ name }).first()

  if (!user) {
    return reply.status(401).send({ message: 'Credenciais inválidas.' })
  }

  const doesPasswordMatch = await bcrypt.compare(password, user.password)

  if (!doesPasswordMatch) {
    return reply.status(401).send({ message: 'Credenciais inválidas.' })
  }

  const token = await reply.jwtSign(
    {
      role: user.role,
    },
    {
      sign: {
        sub: user.id,
        expiresIn: '7d', // Token expira em 7 dias
      },
    },
  )

  return reply.status(200).send({
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  })
}
