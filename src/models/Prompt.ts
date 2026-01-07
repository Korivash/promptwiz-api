export interface Prompt {
    prompt_id: string;
    user_id: string;
    created_at: Date;
    updated_at: Date;
    llm_model: string;
    prompt_text: string;
    tone: string;
    style: string;
    level_of_detail: string;
    intent: string;
}