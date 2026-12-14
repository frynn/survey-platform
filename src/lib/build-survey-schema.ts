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
      let base = z.string();
      base.refine((v) => q.options.includes(v));
      return q.required ? base.min(1, "Pick one answer") : base.optional();
    }
    case "multi": {
      let base = z.array(z.string());
      base.refine(
        (arr) => arr.every((v) => q.options.includes(v)),
        "Invalid option",
      );
      return q.required ? base.min(1, "Pick at least one") : base.optional();
    }
  }
}

export function buildSurveySchema(questions: Question[]) {
  const shape = {};
  for (const q of questions) {
    shape[q.id] = ruleFor(q);
  }
  return z.object(shape);
}
