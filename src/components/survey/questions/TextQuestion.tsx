import { Textarea } from "@/components/ui/textarea";
import type { TextQuestion } from "@/types/survey";

type TextQuestionProps = {
  question: TextQuestion;
  value: string | undefined;
  onChange: (value: string) => void;
};

export default function TextQuestionField({
  question,
  value,
  onChange,
}: TextQuestionProps) {
  return (
    <div className="p-8">
      <Textarea
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.placeholder ?? ""}
      />
    </div>
  );
}
