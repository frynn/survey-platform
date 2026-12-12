import type { Question } from "@/types/survey";
import TextQuestionField from "./questions/TextQuestion";
import NumberQuestionField from "./questions/NumberQuestion";
import SingleQuestionField from "./questions/SingleQuestion";
import MultiQuestionField from "./questions/MultiQuestion";

type QuestionRendererProps = {
  question: Question;
  value: unknown;
  onChange: (value: unknown) => void;
};

export default function QuestionRenderer({
  question,
  value,
  onChange,
}: QuestionRendererProps) {
  const renderField = () => {
    switch (question.type) {
      case "text":
        return (
          <TextQuestionField
            question={question}
            value={value as string | undefined}
            onChange={onChange as (v: string) => void}
          />
        );
      case "number":
        return (
          <NumberQuestionField
            question={question}
            value={value as number | undefined}
            onChange={onChange as (v: number | undefined) => void}
          />
        );
      case "multi":
        return (
          <MultiQuestionField
            question={question}
            value={value as string[]}
            onChange={onChange as (v: string[]) => void}
          />
        );

      case "single":
        return (
          <SingleQuestionField
            question={question}
            value={value as string}
            onChange={onChange as (v: string) => void}
          />
        );
      //проверка на исчерпываемость. Если добавим новый тип question, но не обработаем его в этом свитч кейсе - выдаст ошибку
      default: {
        const _exhaustiveCheck: never = question;
        return null;
      }
    }
  };

  return (
    <div className="space-y-4">
      {/* Даем отступы между элементами */}
      <div>
        <h2 className="text-xl font-semibold">
          {question.title}
          {question.required && <span className="text-red-500 ml-1">*</span>}
        </h2>
        {question.description && (
          <p className="text-muted-foreground text-sm">
            {question.description}
          </p>
        )}
      </div>
      {renderField()}
    </div>
  );
}
