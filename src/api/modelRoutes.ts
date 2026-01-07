import { FastifyInstance } from 'fastify';

const supportedModels = [
  { id: 'gpt-3', name: 'GPT-3' },
  { id: 'bard', name: 'Bard' },
  { id: 'llama-2', name: 'Llama 2' },
];

export async function listModelsRoute(fastify: FastifyInstance) {
  fastify.get(
    '/models',
    async (request, reply) => {
      reply.status(200).send(supportedModels);
    }
  );
}