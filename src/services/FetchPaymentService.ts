import type { Knex } from 'knex'

export class FetchPaymentsService {
  private knex: Knex
  constructor(knex: Knex) {
    this.knex = knex
  }

  async execute() {
    // Busca todos os pagamentos e traz os nomes dos jogadores junto (Join)
    const payments = await this.knex('payments')
      .join('users', 'payments.user_id', '=', 'users.id')
      .select(
        'payments.*',
        'users.name as user_name',
        'users.role as user_role',
      )
      .orderBy('payments.created_at', 'desc')

    return { payments }
  }
}
