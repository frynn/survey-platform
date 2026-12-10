import delay from "@/lib/delay";
import { MOCK_SURVEYS } from "@/mocks/surveys";
import { useQuery } from "@tanstack/react-query";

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
