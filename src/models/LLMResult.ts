export interface LLMResult {
    result_id: string;
    prompt_id: string;
    created_at: Date;
    llm_model: string;
    output_text: string;
    quality_score?: number;
    latency: number;
}