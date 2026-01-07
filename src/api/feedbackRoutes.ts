import { FastifyInstance } from 'fastify';
import { Feedback } from '../models/Feedback';
import { v4 as uuidv4 } from 'uuid';

export async function submitFeedbackRoute(fastify: FastifyInstance) {
  fastify.post<{ Body: { result_id: string; rating: number; comment?: string } }>(
    '/feedback',
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const { result_id, rating, comment } = request.body;

      // Create new feedback
      const newFeedback: Feedback = {
        feedback_id: uuidv4(),
        result_id,
        user_id: 'user-id-placeholder',
        created_at: new Date(),
        rating,
        comment,
      };

      // TODO: Store the feedback in the database
      console.log('Submitted feedback:', newFeedback);

      reply.status(201).send(newFeedback);
    }
  );
}