const { v4: uuidv4 } = require('uuid')
const bcrypt = require('bcrypt')

async function routes (fastify, options) {
  // Register a new user
  fastify.post('/register', async (request, reply) => {
    const { username, email, password } = request.body
    const user_id = uuidv4()
    const created_at = new Date()
    const api_key = uuidv4()
    const apiKeySalt = process.env.API_KEY_SALT
    const api_key_hash = await bcrypt.hash(api_key + apiKeySalt, 10)

    try {
      // Hash the password
      const password_hash = await bcrypt.hash(password, 10)

      // Insert the new user into the database
      const result = await fastify.db.query(
        'INSERT INTO users (user_id, username, email, password_hash, created_at, api_key) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
        [user_id, username, email, password_hash, created_at, api_key_hash]
      )

      reply.code(201).send({ user: result.rows[0], api_key: api_key })
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error registering user' })
    }
  })

  // Login an existing user
  fastify.post('/login', async (request, reply) => {
    const { username, password } = request.body

    try {
      // Retrieve the user from the database
      const result = await fastify.db.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
      )

      if (result.rows.length === 0) {
        reply.code(401).send({ message: 'Invalid credentials' })
        return
      }

      const user = result.rows[0]

      // Compare the provided password with the stored password hash
      const passwordMatch = await bcrypt.compare(password, user.password_hash)

      if (!passwordMatch) {
        reply.code(401).send({ message: 'Invalid credentials' })
        return
      }

      // Authentication successful
      reply.send({ message: 'Login successful', user_id: user.user_id })
    } catch (err) {
      console.error(err)
      reply.code(500).send({ message: 'Error logging in' })
    }
  })

  // Get current user information
  fastify.get('/me', async (request, reply) => {
    // This is a placeholder, authentication is required to implement this properly
    reply.send({ message: 'Get current user information' })
  })
}

module.exports = routes
