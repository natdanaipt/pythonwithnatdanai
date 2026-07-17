import React from 'react';

export type Role = 'student' | 'admin';


export type LearningStatus = 'ยังไม่เรียน' | 'กำลังเรียน' | 'เรียนจบ';

export interface User {
  name: string;
  role: Role;
  learningStatus: LearningStatus;
  preTestScore: number | null;
  postTestScore: number | null;
  completedTabs: number[]; // Indices of tabs studied
  loginTime: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MatchItem {
  id: string;
  term: string;
  definition: string;
}

export interface CodeBlockLine {
  id: string;
  text: string;
  indent: number; // For rendering indentation level
}

export interface CodeOrderGame {
  id: string;
  title: string;
  description: string;
  instructions: string;
  correctOrder: string[]; // List of Line IDs in correct order
  lines: CodeBlockLine[]; // Shuffled lines
}

export interface StudentLog {
  id: string;
  name: string;
  role: Role | string;
  learningStatus: LearningStatus;
  preTestScore: string | number;
  postTestScore: string | number;
  evaluation: string;
  loginTime: string;
  logoutTime: string;
}

export interface WorksheetQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  feedback: string;
  userAnswer?: string;
}

export interface LessonTab {
  id: number;
  title: string;
  icon: string;
  description: string;
  content: React.ReactNode | string;
  videoUrl?: string;
  worksheet?: {
    title: string;
    description: string;
    questions: WorksheetQuestion[];
  };
}
