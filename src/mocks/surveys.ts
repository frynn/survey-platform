//массив опросников
import type { Survey } from "../types/survey";

export const MOCK_SURVEYS: Survey[] = [
  {
    id: "survey-1",
    publicId: "feedback",
    title: "Customer Feedback",
    description: "Help us improve our service",
    allowBack: true,
    questions: [
      {
        id: "q-1",
        type: "single",
        title: "How did you hear about us?",
        description: "Select one option",
        required: true,
        options: ["Google", "Friend", "Social Media"],
      },
      {
        id: "q-2",
        type: "number",
        title: "Rate our service from 1 to 10",
        description: "Where 1 is terrible and 10 is perfect",
        required: true,
        min: 1,
        max: 10,
      },
      {
        id: "q-3",
        type: "text",
        title: "Any additional comments?",
        description: "Feel free to write anything",
        required: false,
        placeholder: "Tell us what you think...",
      },
    ],
  },
  {
    id: "survey-2",
    publicId: "dev-profile",
    title: "Developer Profile",
    description: "Tell us about your tech stack",
    allowBack: false,
    questions: [
      {
        id: "q-1",
        type: "multi",
        title: "Which technologies do you use?",
        description: "Select all that apply",
        required: true,
        options: ["React", "Vue", "Angular", "Svelte"],
      },
      {
        id: "q-2",
        type: "single",
        title: "What is your experience level?",
        description: "Be honest",
        required: true,
        options: ["Junior", "Middle", "Senior"],
      },
      {
        id: "q-3",
        type: "number",
        title: "Years of experience",
        description: "How long have you been coding?",
        required: false,
        min: 0,
        max: 50,
      },
    ],
  },
];
