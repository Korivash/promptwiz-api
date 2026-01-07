const fastifyPlugin = require('fastify-plugin')
const { Pool } = require('pg')

async function connectDB (fastify, options) {
  const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  })

  try {
    await pool.connect()
    fastify.decorate('db', pool)
    console.log('Database connection established')
  } catch (err) {
    console.error('Error connecting to the database:', err)
    process.exit(1)
  }
}

module.exports = { connectDB }
