import delay from "@/lib/delay";
import { MOCK_RESPONSES } from "@/mocks/responses";
import { MOCK_SURVEYS } from "@/mocks/surveys";
import type { SurveyResponse } from "@/types/survey";
import { useMutation, useQuery } from "@tanstack/react-query";

// получаем весь список опросов из моков (в данном случае)
export function useSurveys() {
  return useQuery({
    queryKey: ["surveys"],
    queryFn: async () => {
      await delay(500);
      return MOCK_SURVEYS;
    },
  });
}
// получаем 1 опрос из всех
export function useSurvey(publicId: string) {
  return useQuery({
    queryKey: ["survey", publicId],
    queryFn: async () => {
      await delay(500);
      return MOCK_SURVEYS.find((s) => s.publicId === publicId) ?? null;
    },
  });
}

export function useSubmitResponse() {
  return useMutation({
    mutationFn: async (payload: {
      surveyId: string;
      answers: Record<string, unknown>;
    }) => {
      await delay(600);
      const response: SurveyResponse = {
        id: crypto.randomUUID(),
        surveyId: payload.surveyId,
        answers: payload.answers,
        submittedAt: new Date().toISOString(),
      };
      MOCK_RESPONSES.push(response);
      return response;
    },
  });
}
