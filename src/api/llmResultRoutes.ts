import { FastifyInstance } from 'fastify';
import { LLMResult } from '../models/LLMResult';
import { v4 as uuidv4 } from 'uuid';

export async function submitLLMResultRoute(fastify: FastifyInstance) {
  fastify.post<{ Body: { prompt_id: string; llm_model: string; output_text: string; quality_score?: number; latency: number } }>(
    '/llm_results',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { prompt_id, llm_model, output_text, quality_score, latency } = request.body;

      // Create a new LLM result
      const newLLMResult: LLMResult = {
        result_id: uuidv4(),
        prompt_id,
        created_at: new Date(),
        llm_model,
        output_text,
        quality_score,
        latency,
      };

      // TODO: Store the LLM result in the database
      console.log('Submitted LLM result:', newLLMResult);

      reply.status(201).send(newLLMResult);
    }
  );
}