import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { MultiQuestion } from "@/types/survey";

type MultiQuestionProps = {
  question: MultiQuestion;
  value: string[] | undefined;
  onChange: (v: string[]) => void;
};

export default function MultiQuestionField({
  question,
  value,
  onChange,
}: MultiQuestionProps) {
  const currentValues = value ?? []; // защита от undefined

  const handleCheckedChange = (option: string) => {
    if (currentValues.includes(option)) {
      // Если уже есть — удаляем (фильтруем)
      onChange(currentValues.filter((v) => v !== option));
    } else {
      // Если нет — добавляем в конец (создаем новый массив)
      onChange([...currentValues, option]);
    }
  };

  return (
    <div>
      {question.options.map((item) => (
        <div className="flex items-center space-x-2" key={item}>
          <Checkbox
            checked={currentValues.includes(item)}
            onCheckedChange={() => handleCheckedChange(item)}
            id={`${question.id}-${item}`}
          />
          <Label htmlFor={`${question.id}-${item}`}>{item}</Label>
        </div>
      ))}
    </div>
  );
}
