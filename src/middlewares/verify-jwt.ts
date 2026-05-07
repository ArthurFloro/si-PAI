import { FastifyReply, FastifyRequest } from 'fastify'

export async function verifyJWT(request: FastifyRequest, reply: FastifyReply) {
  try {
    // O Fastify JWT verifica o token no Header 'Authorization: Bearer <token>'
    await request.jwtVerify()
  } catch (err) {
    return reply
      .status(401)
      .send({ message: 'Não autorizado. Faça login primeiro.' })
  }
}

// Middleware extra: Só deixa passar se for Admin
export async function verifyUserRole(
  roleToVerify: 'admin' | 'mensalista' | 'diarista',
) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const { role } = request.user as { role: string }

    if (role !== roleToVerify) {
      return reply
        .status(403)
        .send({ message: 'Acesso restrito ao administrador.' })
    }
  }
}
