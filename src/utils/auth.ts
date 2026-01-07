import { FastifyInstance, FastifyRequest } from 'fastify';

export async function authenticate(fastify: FastifyInstance, request: FastifyRequest) {
  try {
    await request.jwtVerify();
  } catch (err) {
    throw new Error('Authentication required');
  }
}
