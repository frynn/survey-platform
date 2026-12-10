import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSurveys } from "@/hooks/use-surveys";
import { Button } from "@/components/ui/button";

export default function SurveyList() {
  const { data, isLoading, isError } = useSurveys();

  if (isLoading)
    return <div className="p-8 text-center">Loading surveys...</div>;
  if (isError)
    return (
      <div className="p-8 text-center text-red-500">Failed to load surveys</div>
    );
  if (!data)
    return <div className="p-8 text-center text-gray-500">No surveys yet</div>;
  //TODO: можно было добавить к empty state кнопку "Создать опрос"
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Dashboard: Surveys</h1>
      <div className="grid gap-4">
        {data?.map((survey) => (
          <Card key={survey.id}>
            <CardHeader>
              <CardTitle>{survey.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {survey.questions.length} questions
              </span>
              <Button variant="outline">Edit</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
