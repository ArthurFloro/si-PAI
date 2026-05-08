import type { Knex } from 'knex'

export class FetchUsersService {
  private knex: Knex

  constructor(knex: Knex) {
    this.knex = knex
  }

  async execute() {
    const users = await this.knex('users')
      .select('id', 'name', 'role', 'created_at')
      .orderBy('created_at', 'desc')

    return { users }
  }
}
