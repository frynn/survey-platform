import { MOCK_SURVEYS } from "@/mocks/surveys";
import type { Question } from "@/types/survey";
import { z } from "zod";

function ruleFor(q: Question) {
  switch (q.type) {
    case "text": {
      const base = z.string();
      return q.required ? base.min(1, "Required") : base.optional();
    }
    case "number": {
      let base = z.number();
      if (q.min !== undefined) base = base.min(q.min);
      if (q.max !== undefined) base = base.max(q.max);
      return q.required ? base : base.optional();
    }
    case "single": {
      const base = z
        .string()
        .refine((v) => q.options.includes(v), "Pick one answer");
      return q.required ? base.min(1, "Pick one answer") : base.optional();
    }
    case "multi": {
      const base = z
        .array(z.string())
        .refine(
          (arr) => arr.every((v) => q.options.includes(v)),
          "Invalid option",
        );
      return q.required ? base.min(1, "Pick at least one") : base.optional();
    }
    default: {
      const _exhaustive: never = q;
      return _exhaustive;
    }
  }
}

export function buildSurveySchema(questions: Question[]) {
  const shape = Object.fromEntries(questions.map((q) => [q.id, ruleFor(q)]));
  return z.object(shape);
}

// ВРЕМЕННО, для спайка
const schema = buildSurveySchema(MOCK_SURVEYS[0].questions);
console.log("empty q-1:", schema.safeParse({ "q-1": "", "q-2": 5, "q-3": "" }));
console.log(
  "valid:",
  schema.safeParse({ "q-1": "Google", "q-2": 5, "q-3": "" }),
);
