import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { v4 as uuidv4 } from 'uuid';

interface SubmitLLMResultRequest {
  Body: {
    prompt_id: string;
    output_text: string;
    latency: number;
    llm_model: string;
    quality_score?: number;
  };
}

export async function submitLLMResultRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.post<SubmitLLMResultRequest>("/llm_results", async (request, reply) => {
    const { prompt_id, output_text, latency, llm_model, quality_score } = request.body;

    const result_id = uuidv4();

    // TODO: Store LLM result in the database

    reply.status(201).send({ result_id: result_id, message: "LLM result submitted successfully." });
  });
}
