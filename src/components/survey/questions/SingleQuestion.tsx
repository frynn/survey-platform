import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { SingleQuestion } from "@/types/survey";

type SingleQuestionProps = {
  question: SingleQuestion;
  value: string | undefined;
  onChange: (value: string) => void;
};

export default function SingleQuestionField({
  question,
  value,
  onChange,
}: SingleQuestionProps) {
  return (
    <RadioGroup value={value ?? ""} onValueChange={onChange}>
      {question.options.map((item) => (
        <div className="flex items-center space-x-2" key={item}>
          <RadioGroupItem value={item} id={`${question.id}-${item}`} />
          <Label htmlFor={`${question.id}-${item}`}>{item}</Label>
        </div>
      ))}
    </RadioGroup>
  );
}
