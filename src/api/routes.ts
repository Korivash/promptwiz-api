import { FastifyInstance, FastifyPluginOptions } from "fastify";
import { generatePromptRoute } from "./routes/prompts";
import { registerUserRoute, loginUserRoute, getUserRoute } from "./routes/users";
import { submitLLMResultRoute } from "./routes/llm_results";
import { submitFeedbackRoute } from "./routes/feedback";
import { getModelsRoute } from "./routes/models";

export async function routes(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.register(generatePromptRoute);
  fastify.register(submitLLMResultRoute);
  fastify.register(submitFeedbackRoute);
  fastify.register(getUserRoute);
  fastify.register(registerUserRoute);
  fastify.register(loginUserRoute);
  fastify.register(getModelsRoute);
}
