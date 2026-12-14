import QuestionRenderer from "@/components/survey/QuestionRenderer";
import SurveyWizard from "@/components/survey/SurveyWizard";
import { useSurvey } from "@/hooks/use-surveys";
import { useState } from "react";
import { useParams } from "react-router";

export default function SurveyRunner() {
  const { publicId } = useParams();
  const { data, isLoading, isError } = useSurvey(publicId || "");

  if (isLoading)
    return <div className="p-8 text-center">Loading surveys...</div>;
  if (isError)
    return (
      <div className="p-8 text-center text-red-500">Failed to load surveys</div>
    );
  if (!data) return <div className="p-8 text-center">Survey not found.</div>;

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <p className="text-muted-foreground mb-8">{data.description}</p>
      <SurveyWizard
        allowBack={data.allowBack}
        questions={data.questions}
        onFinish={(finalAnswers) =>
          console.log("Опрос пройден. Ответы: ", finalAnswers)
        }
      />
    </div>
  );
}
