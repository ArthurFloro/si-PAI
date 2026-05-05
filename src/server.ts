import { fastify } from 'fastify'

const app = fastify()

app.get('/hello', () => {
  return 'Hello World'
})

app.listen({ port: 3333 }, () => {
  console.log('HTTP server is runing')
})
