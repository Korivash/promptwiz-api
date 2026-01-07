const { v4: uuidv4 } = require('uuid')

async function routes (fastify, options) {
  // Generate prompts based on user intent and parameters
  fastify.post('/generate', async (request, reply) => {
    const { intent, style, tone, level_of_detail, llm_model, user_id } = request.body
    const prompt_id = uuidv4()
    const created_at = new Date()
    // Logic for prompt generation (using intent, style, tone, level_of_detail, llm_model)
    // For now, just a placeholder
    const prompt_text = `This is a generated prompt for intent: ${intent}, style: ${style}, tone: ${tone}, level of detail: ${level_of_detail}, model: ${llm_model}`

    try {
      const result = await fastify.db.query(
        'INSERT INTO prompts (prompt_id, user_id, created_at, style, llm_model, prompt_text, tone, level_of_detail, intent) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
        [prompt_id, user_id, created_at, style, llm_model, prompt_text, tone, level_of_detail, intent]
      )
      reply.code(201).send(result.rows[0])
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error generating prompt' })
    }
  })

  // Retrieve a specific prompt
  fastify.get('/:prompt_id', async (request, reply) => {
    const { prompt_id } = request.params
    try {
      const result = await fastify.db.query(
        'SELECT * FROM prompts WHERE prompt_id = $1',
        [prompt_id]
      )
      if (result.rows.length === 0) {
        reply.code(404).send({ message: 'Prompt not found' })
        return
      }
      reply.send(result.rows[0])
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error retrieving prompt' })
    }
  })
}

module.exports = routes
