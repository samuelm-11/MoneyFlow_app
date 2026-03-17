export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string | null; created_at: string };
        Insert: { id: string; email?: string | null; created_at?: string };
        Update: { email?: string | null };
      };
      accounts: {
        Row: { id: string; user_id: string; name: string; type: string; initial_balance: number; created_at: string };
        Insert: { id?: string; user_id: string; name: string; type: string; initial_balance?: number; created_at?: string };
        Update: { name?: string; type?: string; initial_balance?: number };
      };
      categories: {
        Row: { id: string; user_id: string; name: string; type: "income" | "expense"; monthly_limit: number | null; icon: string | null; is_active: boolean; created_at: string };
        Insert: { id?: string; user_id: string; name: string; type: "income" | "expense"; monthly_limit?: number | null; icon?: string | null; is_active?: boolean; created_at?: string };
        Update: { name?: string; type?: "income" | "expense"; monthly_limit?: number | null; icon?: string | null; is_active?: boolean };
      };
      transactions: {
        Row: { id: string; user_id: string; account_id: string | null; category_id: string | null; type: "income" | "expense"; amount: number; source_or_destination: string | null; description: string | null; transaction_date: string; created_at: string };
        Insert: { id?: string; user_id: string; account_id?: string | null; category_id?: string | null; type: "income" | "expense"; amount: number; source_or_destination?: string | null; description?: string | null; transaction_date: string; created_at?: string };
        Update: { account_id?: string | null; category_id?: string | null; type?: "income" | "expense"; amount?: number; source_or_destination?: string | null; description?: string | null; transaction_date?: string };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
