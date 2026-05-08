import type { Knex } from 'knex'

interface CreatePaymentRequest {
  userId: string
  month: string
  receiptUrl?: string
}

export class CreatePaymentService {
  private knex: Knex

  constructor(knex: Knex) {
    this.knex = knex
  }

  async execute({ userId, month, receiptUrl }: CreatePaymentRequest) {
    const user = await this.knex('users').where({ id: userId }).first()

    if (!user) {
      throw new Error('peladeiro não encontrado')
    }

    const amount = user.role === 'mensalista' ? 10.0 : 5.0

    const [payment] = await this.knex('payments')
      .insert({
        user_id: userId,
        reference_month: month,
        amount,
        receipt_url: receiptUrl,
        is_confirmed: false,
      })
      .returning('*')

    return payment
  }
}
