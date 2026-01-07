async function routes (fastify, options) {
  // List supported LLM models
  fastify.get('/', async (request, reply) => {
    const models = [
      { id: 'gpt-3', name: 'GPT-3' },
      { id: 'bard', name: 'Bard' },
      { id: 'llama-2', name: 'Llama 2' }
    ]
    reply.send(models)
  })
}

module.exports = routes
