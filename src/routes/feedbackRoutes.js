const { v4: uuidv4 } = require('uuid')

async function routes (fastify, options) {
  // Submit feedback for an LLM result
  fastify.post('/', async (request, reply) => {
    const { result_id, user_id, rating, comment } = request.body
    const feedback_id = uuidv4()
    const created_at = new Date()

    try {
      const result = await fastify.db.query(
        'INSERT INTO feedback (feedback_id, result_id, user_id, rating, comment, created_at) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [feedback_id, result_id, user_id, rating, comment, created_at]
      )
      reply.code(201).send(result.rows[0])
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error submitting feedback' })
    }
  })
}

module.exports = routes
