export type Priority = "low" | "medium" | "high" | "urgent";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  note?: string;
  dueDate: string;        // ISO string
}