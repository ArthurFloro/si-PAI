import type { Knex } from 'knex'

export async function up(knex: Knex): Promise<void> {
  await knex.schema
    .createTable('users', (table) => {
      table.uuid('id').primary().defaultTo(knex.fn.uuid())
      table.string('name').notNullable().unique()
      table.string('password').notNullable()
      table
        .enum('role', ['admin', 'mensalista', 'diarista'])
        .defaultTo('mensalista')
      table.timestamp('created_at').defaultTo(knex.fn.now())
    })

    .createTable('payments', (table) => {
      table.uuid('id').references('id').inTable('users').onDelete('CASCADE')
      table.decimal('amount', 10, 2).notNullable()
      table.string('reference_month').notNullable()
      table.string('receipt_url').notNullable()
      table.boolean('is_corfimed').defaultTo(false)
      table.timestamp('created_at').defaultTo(knex.fn.now())
    })
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable('payments').dropTable('users')
}
