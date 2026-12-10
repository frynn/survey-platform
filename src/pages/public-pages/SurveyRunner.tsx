import { useSurvey } from "@/hooks/use-surveys";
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

      <div className="border rounded-lg p-8 text-center bg-muted/50">
        Wizard will be here soon...
        <br />({data.questions.length} questions)
      </div>
    </div>
  );
}
