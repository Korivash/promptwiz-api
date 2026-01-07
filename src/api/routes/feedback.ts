import { FastifyInstance, FastifyPluginOptions, FastifyRequest } from "fastify";
import { v4 as uuidv4 } from 'uuid';

interface SubmitFeedbackRequest {
  Body: {
    result_id: string;
    rating: number;
    comment?: string;
  };
}

export async function submitFeedbackRoute(fastify: FastifyInstance, options: FastifyPluginOptions) {
  fastify.post<SubmitFeedbackRequest>("/feedback", async (request, reply) => {
    const { result_id, rating, comment } = request.body;

    const feedback_id = uuidv4();

    // TODO: Store feedback in the database

    reply.status(201).send({ feedback_id: feedback_id, message: "Feedback submitted successfully." });
  });
}
