import SurveyWizard from "@/components/survey/SurveyWizard";
import { useSubmitResponse, useSurvey } from "@/hooks/use-surveys";
import { useParams } from "react-router";

export default function SurveyRunner() {
  const { publicId } = useParams();
  const { data, isLoading, isError: isSurveyError } = useSurvey(publicId || "");
  const {
    mutate,
    isPending,
    isSuccess,
    isError: isSubmitError,
  } = useSubmitResponse();

  if (isLoading)
    return <div className="p-8 text-center">Loading surveys...</div>;
  if (isSurveyError)
    return (
      <div className="p-8 text-center text-red-500">Failed to load surveys</div>
    );
  if (!data) return <div className="p-8 text-center">Survey not found.</div>;
  if (isSuccess)
    return (
      <div className="p-8 max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Thank you!</h1>
        <p className="text-muted-foreground">
          Your response has been submitted.
        </p>
      </div>
    );

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <p className="text-muted-foreground mb-8">{data.description}</p>
      <SurveyWizard
        allowBack={data.allowBack}
        questions={data.questions}
        isSubmitting={isPending}
        onFinish={(answers) => mutate({ surveyId: data.id, answers })}
      />
      {isSubmitError && (
        <p className="text-red-500">Submit failed, try again.</p>
      )}
    </div>
  );
}
