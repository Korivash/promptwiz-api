import { FastifyInstance, FastifyPluginOptions } from "fastify";

export async function getModelsRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.get("/models", async (request, reply) => {
    const models = ["GPT-3", "Bard", "Llama 2"]; // Replace with actual list of supported models
    reply.status(200).send(models);
  });
}
