export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum Status {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  ON_HOLD = 'On Hold'
}

export enum Category {
  WORK = 'Work',
  PERSONAL = 'Personal',
  HEALTH = 'Health',
  FINANCE = 'Finance',
  HOME = 'Home'
}

export interface Task {
  id: string;
  title: string;
  category: Category;
  priority: Priority;
  status: Status;
  dueDate: string;
  isRecurring?: boolean;
}

export interface Habit {
  id: string;
  name: string;
  emoji: string;
  streak: number;
  completedDays: boolean[]; // Mon-Sun
}

export interface Quote {
  text: string;
  author: string;
}

export type View = 'dashboard' | 'tasks' | 'habits' | 'calendar' | 'garden' | 'journal' | 'focus';

// New Types
export type Theme = 'sakura' | 'mint' | 'lavender' | 'gold';

export interface JournalEntry {
  id: string;
  date: string;
  mood: 'happy' | 'neutral' | 'sad' | 'excited' | 'tired';
  text: string;
}

export interface GardenItem {
  id: string;
  name: string;
  emoji: string;
  cost: number; // XP needed
  unlocked: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

export interface UserStats {
  xp: number;
  totalFocusMinutes: number;
  tasksCompleted: number;
}