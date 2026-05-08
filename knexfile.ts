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
    seeds: {
      extension: 'ts',
      directory: './src/database/seeds',
    },
  },

  production: {
    client: 'postgresql',
    connection: process.env.DATABASE_URL as string,
    migrations: {
      directory: './src/database/migrations',
    },
    seeds: {
      directory: './src/database/seeds',
    },
  },
}
