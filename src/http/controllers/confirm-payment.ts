import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { setupKnex } from '../../database/database.js'
import { ConfirmPaymentService } from '../../services/ConfirmPaymentService.js'

export async function confirmPayment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const confirmPaymentParamsSchema = z.object({
    id: z.string().uuid(),
  })

  const { id } = confirmPaymentParamsSchema.parse(request.params)

  const confirmPaymentService = new ConfirmPaymentService(setupKnex)

  await confirmPaymentService.execute({ paymentId: id })

  return reply.status(204).send()
}
