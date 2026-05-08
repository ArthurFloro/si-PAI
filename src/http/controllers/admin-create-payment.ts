import type { FastifyReply, FastifyRequest } from 'fastify'
import { z } from 'zod'
import { setupKnex } from '../../database/database.js'
import { CreatePaymentService } from '../../services/create-payment-service.js'

export async function adminCreatePayment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const adminCreatePaymentSchema = z.object({
    userId: z.string().uuid(),
    month: z.string(),
  })

  const { userId, month } = adminCreatePaymentSchema.parse(request.body)

  // Chamar o service, sem receiptUrl pois é registro manual pelo admin
  const createPaymentService = new CreatePaymentService(setupKnex)

  const payment = await createPaymentService.execute({
    userId,
    month,
  })

  // Como o admin que lançou, já podemos confirmar automaticamente
  await setupKnex('payments')
    .where({ id: payment.id })
    .update({ is_confirmed: true })

  return reply.status(201).send({ payment: { ...payment, is_confirmed: true } })
}
