import type { FastifyInstance } from 'fastify'
import { verifyJWT, verifyUserRole } from '../../middlewares/verify-jwt.js'
import { createPayment } from '../controllers/create-payment.js'
import { adminCreatePayment } from '../controllers/admin-create-payment.js'
import { fetchPayments } from '../controllers/fetch-payments.js'
import { confirmPayment } from '../controllers/confirm-payment.js'

export async function paymentsRoutes(app: FastifyInstance) {
  // Rotas autenticadas (Qualquer usuário logado)
  app.post('/payments', { onRequest: [verifyJWT] }, createPayment)

  // Rotas restritas ao Administrador
  app.post(
    '/admin/payments',
    { onRequest: [verifyJWT, verifyUserRole('admin')] },
    adminCreatePayment,
  )

  app.get(
    '/payments',
    { onRequest: [verifyJWT, verifyUserRole('admin')] },
    fetchPayments,
  )

  app.patch(
    '/admin/payments/:id/confirm',
    { onRequest: [verifyJWT, verifyUserRole('admin')] },
    confirmPayment,
  )
}
