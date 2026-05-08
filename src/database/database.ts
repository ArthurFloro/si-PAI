import knex from 'knex'
import knexConfig from '../../knexfile.js'

const config =
  process.env.NODE_ENV === 'production'
    ? knexConfig.production
    : knexConfig.development

export const setupKnex = knex(config)
