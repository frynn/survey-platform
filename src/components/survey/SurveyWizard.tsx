import { useState } from "react";
import QuestionRenderer from "./QuestionRenderer";
import type { Question } from "@/types/survey";
import { Button } from "../ui/button";

type SurveyWizardProps = {
  allowBack: boolean;
  questions: Question[];
  onFinish: (v: Record<string, unknown>) => void;
};

export default function SurveyWizard({
  allowBack,
  questions,
  onFinish,
}: SurveyWizardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});

  const currentQuestion = questions[currentIndex];
  const currentValue = answers[currentQuestion.id];

  const handleAnswerChange = (newValue: unknown) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: newValue }));
  };

  const onClickNext = () => {
    if (currentIndex === questions.length - 1) return onFinish(answers);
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
      <QuestionRenderer
        question={currentQuestion}
        value={currentValue}
        onChange={handleAnswerChange}
      />
      <div className="flex gap-4">
        {allowBack && currentIndex > 0 ? (
          <Button
            type="button"
            title="Back"
            variant="default"
            onClick={onClickBack}
          >
            Back
          </Button>
        ) : null}
        <Button
          type="button"
          title="Next"
          variant="default"
          onClick={onClickNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
