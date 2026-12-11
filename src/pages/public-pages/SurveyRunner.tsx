import QuestionRenderer from "@/components/survey/QuestionRenderer";
import { useSurvey } from "@/hooks/use-surveys";
import { useState } from "react";
import { useParams } from "react-router";

export default function SurveyRunner() {
  const { publicId } = useParams();
  const { data, isLoading, isError } = useSurvey(publicId || "");
  const [currentValue, setCurrentValue] = useState<unknown>(undefined);

  if (isLoading)
    return <div className="p-8 text-center">Loading surveys...</div>;
  if (isError)
    return (
      <div className="p-8 text-center text-red-500">Failed to load surveys</div>
    );
  if (!data) return <div className="p-8 text-center">Survey not found.</div>;

  const numQuestion = data.questions.find((q) => q.type === "number");
  // временная выборка для проверки работы рендерера

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <p className="text-muted-foreground mb-8">{data.description}</p>

      {numQuestion ? (
        <QuestionRenderer
          question={numQuestion}
          value={currentValue}
          onChange={setCurrentValue}
        />
      ) : (
        <p>No numeric question</p>
      )}

      <pre className="mt-4 p-4 bg-muted text-sm">
        {JSON.stringify({ currentValue }, null, 2)}
      </pre>
    </div>
  );
}
