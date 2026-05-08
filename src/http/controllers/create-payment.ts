import type { FastifyReply, FastifyRequest } from 'fastify'
import { setupKnex } from '../../database/database.js'
import { CreatePaymentService } from '../../services/create-payment-service.js'
import fs from 'node:fs'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import crypto from 'node:crypto'

export async function createPayment(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const data = await request.file()

  if (!data) {
    return reply.status(400).send({ message: 'Comprovante não enviado.' })
  }

  // Obter o mês a partir dos campos do multipart
  const monthField = data.fields.month as any
  const month = monthField?.value

  if (!month) {
    return reply.status(400).send({ message: 'Mês de referência não enviado.' })
  }

  // Salvar o arquivo localmente (apenas para ambiente de desenvolvimento)
  const uploadsDir = path.resolve(__dirname, '../../../../uploads')

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
  }

  const fileHash = crypto.randomBytes(16).toString('hex')
  const fileName = `${fileHash}-${data.filename}`
  const filePath = path.resolve(uploadsDir, fileName)

  await pipeline(data.file, fs.createWriteStream(filePath))

  const receiptUrl = `/uploads/${fileName}`

  // Chamar o service
  const createPaymentService = new CreatePaymentService(setupKnex)

  // request.user vem do verifyJWT
  const payment = await createPaymentService.execute({
    userId: request.user.sub,
    month,
    receiptUrl,
  })

  return reply.status(201).send({ payment })
}
