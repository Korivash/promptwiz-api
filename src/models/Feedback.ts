export interface Feedback {
    feedback_id: string;
    result_id: string;
    user_id: string;
    created_at: Date;
    rating: number;
    comment?: string;
}