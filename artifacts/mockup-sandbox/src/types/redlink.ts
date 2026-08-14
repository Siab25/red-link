export type RedlinkPage =
  | "login"
  | "register"
  | "home"
  | "academy"
  | "lesson"
  | "response"
  | "quiz"
  | "profile";

export interface RedlinkUser {
  name: string;
  username: string;
  password: string;
  xp: number;
  completed: string[];
  quizAttempts: number;
  badges: string[];
}

export interface Lesson {
  id: string;
  title: string;
  objective: string;
  content: string[];
  remember: string;
  health: string;
  challenge: string;
  video: string;
}

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
}