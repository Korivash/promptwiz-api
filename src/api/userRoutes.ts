import { FastifyInstance } from 'fastify';
import { User } from '../models/User';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { ZodTypeProvider } from 'fastify/type-provider';
import { z } from 'zod'  // Import Zod

// Zod schema for user registration
const registerUserSchema = z.object({
  username: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
});

// Zod schema for user login
const loginUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});


export async function registerUserRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: z.infer<typeof registerUserSchema> }>(
    '/users/register',
    { schema: { body: registerUserSchema } },
    async (request, reply) => {
      const { username, email, password } = request.body;

      // Hash the password
      const passwordHash = await bcrypt.hash(password, 10);

      // Generate a unique API key
      const apiKey = uuidv4();

      // Create a new user
      const newUser: User = {
        user_id: uuidv4(),
        username,
        email,
        password_hash: passwordHash,
        api_key: apiKey,
        created_at: new Date(),
      };

      // TODO: Store the user in the database
      console.log('New user:', newUser);

      reply.status(201).send({ message: 'User registered successfully', apiKey: apiKey });
    }
  );
}

export async function loginUserRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: z.infer<typeof loginUserSchema> }>(
    '/users/login',
    { schema: { body: loginUserSchema } },
    async (request, reply) => {
      const { username, password } = request.body;

      // TODO: Retrieve the user from the database by username
      const user: User | undefined = undefined; // Replace with actual database lookup

      if (!user) {
        reply.status(401).send({ message: 'Invalid username or password' });
        return;
      }

      // Compare the password with the stored hash
      const passwordMatch = await bcrypt.compare(password, user.password_hash);

      if (!passwordMatch) {
        reply.status(401).send({ message: 'Invalid username or password' });
        return;
      }

      // Generate a JWT token
      // const token = fastify.jwt.sign({ user_id: user.user_id, username: user.username });

      reply.status(200).send({ message: 'Login successful' });
    }
  );
}

export async function getCurrentUserRoute(fastify: FastifyInstance) {
  fastify.get(
    '/users/me',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      // Access user information from the request object
      // const user = request.user;

      // TODO: Fetch user details from database using user_id

      reply.status(200).send({ message: 'Current user route' });
    }
  );
}