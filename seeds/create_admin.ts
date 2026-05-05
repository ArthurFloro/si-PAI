import bcrypt from 'bcryptjs'
import type { Knex } from 'knex'

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex('payments').del()
  await knex('users').del()

  const hashPassword = await bcrypt.hash('admin123', 8)

  // Inserts seed entries
  await knex('users').insert({
    name: 'Admin Pelada',
    password: hashPassword,
    role: 'admin',
  })

  console.log('✅ Usuário admin criado com sucesso')
}
