import { fastify } from 'fastify'
import fastifyJwt from '@fastify/jwt'
import fastifyMultipart from '@fastify/multipart'
import { usersRoutes } from './http/routes/users.js'
import { paymentsRoutes } from './http/routes/payments.js'

const app = fastify()

app.register(fastifyJwt, {
  secret: 'si-pai-super-secret-key-123', // Em prod usar variável de ambiente
})

app.register(fastifyMultipart, {
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
})

app.register(usersRoutes)
app.register(paymentsRoutes)

app.listen({ port: 3333 }, () => {
  console.log('HTTP server is running on port 3333')
})
