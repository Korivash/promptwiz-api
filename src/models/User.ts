export interface User {
  user_id: string;
  username: string;
  email: string;
  password_hash: string;
  api_key: string;
  created_at: Date;
}