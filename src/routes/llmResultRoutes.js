const { v4: uuidv4 } = require('uuid')

async function routes (fastify, options) {
  // Submit an LLM result for a prompt
  fastify.post('/', async (request, reply) => {
    const { prompt_id, quality_score, output_text, latency, llm_model } = request.body
    const result_id = uuidv4()
    const created_at = new Date()

    try {
      const result = await fastify.db.query(
        'INSERT INTO llm_results (result_id, prompt_id, quality_score, output_text, latency, llm_model, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
        [result_id, prompt_id, quality_score, output_text, latency, llm_model, created_at]
      )
      reply.code(201).send(result.rows[0])
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error submitting LLM result' })
    }
  })
}

module.exports = routes
