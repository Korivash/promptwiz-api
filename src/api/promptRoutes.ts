import { FastifyInstance } from 'fastify';
import { Prompt } from '../models/Prompt';
import { v4 as uuidv4 } from 'uuid';

export async function generatePromptRoute(fastify: FastifyInstance) {
  fastify.post<{ Body: { intent: string; llm_model: string; tone?: string; style?: string; level_of_detail?: string } }>(
    '/prompts/generate',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { intent, llm_model, tone, style, level_of_detail } = request.body;

      // TODO: Implement prompt generation logic here
      const promptText = `Write a prompt for ${llm_model} with the intent: ${intent}. Tone: ${tone || 'neutral'}, Style: ${style || 'default'}, Level of Detail: ${level_of_detail || 'medium'}`;

      // Create a new prompt
      const newPrompt: Prompt = {
        prompt_id: uuidv4(),
        user_id: 'user-id-placeholder',
        created_at: new Date(),
        updated_at: new Date(),
        llm_model,
        prompt_text: promptText,
        tone: tone || 'neutral',
        style: style || 'default',
        level_of_detail: level_of_detail || 'medium',
        intent,
      };

      // TODO: Store the prompt in the database
      console.log('Generated prompt:', newPrompt);

      reply.status(201).send(newPrompt);
    }
  );
}

export async function getPromptRoute(fastify: FastifyInstance) {
  fastify.get<{ Params: { prompt_id: string } }>(
    '/prompts/:prompt_id',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { prompt_id } = request.params;

      // TODO: Retrieve the prompt from the database
      const prompt: Prompt | undefined = undefined; // Replace with actual database lookup

      if (!prompt) {
        reply.status(404).send({ message: 'Prompt not found' });
        return;
      }

      reply.status(200).send(prompt);
    }
  );
}