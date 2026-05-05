export default {
  development: {
    client: 'sqlite3',
    connection: {
      filename: './src/database/dev.sqlite3',
    },
    useNullAsDefault: true,
    migrations: {
      extension: 'ts',
      directory: './src/database/migrations',
    },
  },

  production: {
    client: 'postgresql',
    connection: process.env.DATABASE_URL,
    migrations: {
      directory: './src/database/migrations',
    },
  },
}
