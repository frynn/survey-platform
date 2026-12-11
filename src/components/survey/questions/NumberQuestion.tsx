import { Input } from "@/components/ui/input";
import type { NumberQuestion } from "@/types/survey";

type NumberQuestionProps = {
  question: NumberQuestion;
  value: number | undefined;
  onChange: (value: number | undefined) => void;
};

export default function NumberQuestionField({
  question,
  value,
  onChange,
}: NumberQuestionProps) {
  return (
    <div className="p-8">
      <Input
        type="number"
        min={question.min}
        max={question.max}
        value={value ?? ""}
        onChange={(e) => {
          const raw = e.target.value;
          onChange(raw === "" ? undefined : Number(raw));
        }}
      />
    </div>
  );
}
