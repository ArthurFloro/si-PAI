import type { FastifyReply, FastifyRequest } from 'fastify'
import { knex } from '../../database/database.js'
import { FetchPaymentsService } from '../../services/FetchPaymentService.js'

export async function fetchPayments(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const fetchPaymentsService = new FetchPaymentsService(knex)
  
  const { payments } = await fetchPaymentsService.execute()

  return reply.status(200).send({ payments })
}
