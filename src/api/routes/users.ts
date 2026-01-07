import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

interface RegisterUserRequest {
  Body: {
    username: string;
    password: string;
    email: string;
  };
}

interface LoginUserRequest {
  Body: {
    username: string;
    password: string;
  };
}

export async function registerUserRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.post<RegisterUserRequest>("/users/register", async (request, reply) => {
    const { username, password, email } = request.body;

    // TODO: Validate input

    const user_id = uuidv4();
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);
    const api_key = uuidv4(); // In reality, generate a more secure API key

    // TODO: Store user in the database

    reply.status(201).send({ user_id: user_id, username: username, email: email, api_key: api_key, message: "User registered successfully." });
  });
}

export async function loginUserRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.post<LoginUserRequest>("/users/login", async (request, reply) => {
    const { username, password } = request.body;

    // TODO: Retrieve user from the database by username
    const user = { user_id: uuidv4(), username: username, password_hash: await bcrypt.hash("dummy_password", 10) }; // Replace with actual user data from DB

    if (!user) {
      reply.status(401).send({ message: "Invalid credentials" });
      return;
    }

    // TODO: Compare password with stored hash
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      reply.status(401).send({ message: "Invalid credentials" });
      return;
    }

    // TODO: Generate and return a JWT token for authentication
    const token = "dummy_jwt_token";

    reply.status(200).send({ token: token, message: "Login successful." });
  });
}

export async function getUserRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.get("/users/me", async (request, reply) => {
    // TODO: Authenticate user using API key or JWT

    // TODO: Retrieve user information from the database
    const user = { user_id: uuidv4(), username: "testuser", email: "test@example.com" }; // Replace with actual user data from DB

    reply.status(200).send(user);
  });
}
