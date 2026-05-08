import type { Knex } from 'knex'
import bcrypt from 'bcryptjs'

interface CreateUserRequest {
  name: string
  password: string
  role?: 'admin' | 'mensalista' | 'diarista' | undefined
}

export class CreateUserService {
  private knex: Knex

  constructor(knex: Knex) {
    this.knex = knex
  }

  async execute({ name, password, role }: CreateUserRequest) {
    const userWithSameName = await this.knex('users').where({ name }).first()

    if (userWithSameName) {
      throw new Error('Usuário com este nome já existe.')
    }

    const passwordHash = await bcrypt.hash(password, 6)

    const [user] = await this.knex('users')
      .insert({
        name,
        password: passwordHash,
        role,
      })
      .returning(['id', 'name', 'role', 'created_at'])

    return { user }
  }
}
