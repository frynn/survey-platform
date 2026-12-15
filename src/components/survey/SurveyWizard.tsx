import { useMemo, useState } from "react";
import QuestionRenderer from "./QuestionRenderer";
import type { Question } from "@/types/survey";
import { Button } from "../ui/button";
import { buildSurveySchema } from "@/lib/build-survey-schema";
import { useForm, Controller } from "react-hook-form";
import type { Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

type SurveyWizardProps = {
  allowBack: boolean;
  questions: Question[];
  onFinish: (v: Record<string, unknown>) => void;
  isSubmitting?: boolean;
};

export default function SurveyWizard({
  allowBack,
  questions,
  onFinish,
  isSubmitting,
}: SurveyWizardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  const schema = useMemo(() => buildSurveySchema(questions), [questions]);

  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema) as Resolver<Record<string, unknown>>,
    mode: "onTouched",
  });

  const onClickNext = async () => {
    const isValid = await form.trigger(currentQuestion.id);
    if (!isValid) return;
    if (currentIndex === questions.length - 1) {
      form.handleSubmit(onFinish)();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const onClickBack = () => {
    if (!allowBack || currentIndex === 0) return;
    setCurrentIndex((prev) => prev - 1);
  };

  if (!questions || questions.length === 0) {
    return <div className="p-4 text-center">No questions in this survey.</div>;
  }

  return (
    <div className="flex flex-col gap-4 mt-8">
      <Controller
        control={form.control}
        name={currentQuestion.id}
        render={({ field, fieldState }) => (
          <div>
            <QuestionRenderer
              question={currentQuestion}
              value={field.value}
              onChange={field.onChange}
            />
            {fieldState.error?.message && (
              <p className="text-sm text-red-500 mt-2">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />
      <div className="flex gap-2 mt-8">
        {allowBack && currentIndex > 0 && (
          <Button
            type="button"
            variant="outline"
            onClick={onClickBack}
            disabled={isSubmitting}
          >
            Back
          </Button>
        )}
        <Button type="button" onClick={onClickNext} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : isLast ? "Submit" : "Next"}
        </Button>
      </div>
    </div>
  );
}
