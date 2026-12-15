//доменные типы
export type QuestionType = "single" | "multi" | "text" | "number";

interface BaseQuestion {
  id: string;
  type: QuestionType;
  title: string;
  description: string;
  required: boolean;
}

export interface TextQuestion extends BaseQuestion {
  type: "text";
  placeholder?: string;
}

export interface SingleQuestion extends BaseQuestion {
  type: "single";
  options: string[];
}

export interface MultiQuestion extends BaseQuestion {
  type: "multi";
  options: string[];
}

export interface NumberQuestion extends BaseQuestion {
  type: "number";
  min?: number;
  max?: number;
}

export type Question =
  | TextQuestion
  | SingleQuestion
  | MultiQuestion
  | NumberQuestion;

export interface Survey {
  id: string;
  publicId: string;
  title: string;
  description: string;
  questions: Question[];
  allowBack: boolean;
}

export type SurveyResponse = {
  id: string;
  surveyId: string;
  answers: Record<string, unknown>;
  submittedAt: string;
};
