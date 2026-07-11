export type SectionName = "VARC" | "DILR" | "QA";

export interface MockAttempt {
  id: string;
  title: string;
  score: number;
  percentile: number;
  accuracy: number;
  submitted_at: string;
}

export interface ProfileRow {
  id: string;
  user_id: string;
  name: "Rohit" | "Dishita";
  target_percentile: number;
  created_at: string;
}
