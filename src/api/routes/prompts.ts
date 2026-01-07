import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { v4 as uuidv4 } from 'uuid';

interface GeneratePromptRequest {
  Body: {
    intent: string;
    style?: string;
    tone?: string;
    level_of_detail?: string;
    llm_model?: string;
  };
}

interface GetPromptRequest {
  Params: {
    prompt_id: string;
  };
}

export async function generatePromptRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.post<GeneratePromptRequest>("/prompts/generate", async (request, reply) => {
    // TODO: Implement prompt generation logic using AI and LLMs
    const { intent, style, tone, level_of_detail, llm_model } = request.body;

    const prompt_id = uuidv4();
    const prompt_text = `This is a dummy prompt generated for intent: ${intent}. Please replace with actual AI-generated prompt. Style: ${style}, Tone: ${tone}, Detail: ${level_of_detail}, Model: ${llm_model}`

    // TODO: Store prompt in the database

    reply.status(200).send({ prompt_id: prompt_id, prompt_text: prompt_text });
  });

  fastify.get<GetPromptRequest>("/prompts/:prompt_id", async (request, reply) => {
    const { prompt_id } = request.params;

    // TODO: Retrieve prompt from the database
    const prompt = { prompt_id: prompt_id, prompt_text: `This is a dummy prompt with id: ${prompt_id}. Please replace with database retrieval.` };

    if (!prompt) {
      reply.status(404).send({ message: "Prompt not found" });
      return;
    }

    reply.status(200).send(prompt);
  });
}
