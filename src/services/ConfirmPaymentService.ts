import type { Knex } from 'knex'

interface ConfirmPaymentRequest {
  paymentId: string
}

export class ConfirmPaymentService {
  private knex: Knex

  constructor(knex: Knex) {
    this.knex = knex
  }

  async execute({ paymentId }: ConfirmPaymentRequest) {
    // verificando se o pagamento existe
    const payment = await this.knex('payments').where({ id: paymentId }).first()

    if (!payment) {
      throw new Error('pagamento não encontrado')
    }

    // atualizando status para confirmado
    await this.knex('payments')
      .where({ id: paymentId })
      .update({ is_confirmed: true })

    return { message: 'Pagamento confirmado com sucesso!' }
  }
}
