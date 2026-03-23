export type Level = 'Principiante' | 'Intermedio' | 'Avanzado';
export type Plan = 'basic' | 'premium';

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  completed: boolean;
  category?: string;
  isExtra?: boolean;
  image?: string;
}

export interface WorkoutDay {
  id: string;
  title: string;
  exercises: Exercise[];
}

export interface UserSettings {
  workoutTime: string;
  remindersEnabled: boolean;
  alarmEnabled: boolean;
  reminderFrequency: 'daily' | 'workout-days';
}

export interface UserState {
  name: string;
  plan: Plan;
  currentWeek: number;
  workoutRoutine: WorkoutDay[];
  onboarded: boolean;
  stats: {
    sessions: number;
    streak: number;
    achievements: number;
    xp: number;
  };
  dailyStats?: {
    water: number;
    calories: number;
    steps: number;
  };
  settings?: UserSettings;
  createdAt?: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
