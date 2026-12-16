# survey-platform

A small survey builder. Admins create surveys from different question types, respondents go through them as a step-by-step wizard.

I'm building this as a portfolio project while preparing for frontend interviews, so the focus is on the things that actually get asked about: form state, validation, dynamic schemas, type safety.

**Status:** work in progress. The respondent wizard is done. The admin constructor is next.

## What's working

- `/dashboard/surveys` — list of surveys (admin side)
- `/survey/:publicId` — public survey runner:
  - step-by-step wizard with Next / Back
  - four question types: `text`, `number`, `single`, `multi`
  - per-step validation
  - success screen after submit

The admin constructor (`/dashboard/surveys/:id/edit`) is not implemented yet. The "Edit" button on the list currently does nothing.

## Tech stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4 + shadcn/ui** — UI primitives
- **TanStack Query** — data fetching (currently over mocks, see below)
- **React Hook Form + Zod** — forms and validation
- **React Router** — routing

Planned for the constructor: **Zustand** (local UI state, not server state) and **dnd-kit** (reordering questions).

Not used on purpose: Redux, XState, real backend, auth. This is a frontend-focused project; adding those would eat the time without adding anything interesting to talk about.

## Running locally

```bash
npm install
npm run dev
```

Then open:

http://localhost:5173/dashboard/surveys

http://localhost:5173/survey/feedback

http://localhost:5173/survey/dev-profile

## How the data layer works
There is no backend yet. `src/mocks/` contains fake surveys and responses, and `src/hooks/use-surveys.ts` wraps them with `useQuery / useMutation`. Every mock call goes through a `delay(400..600)` helper so loading states are actually visible — otherwise everything renders instantly and you never see `isPending` in action.

The swap to a real API is meant to be small: change the `queryFn / mutationFn` body, delete the mocks, the UI doesn't need to know. That's the whole reason the hooks live in their own folder instead of inside the pages.

## A few decisions worth mentioning

### Discriminated union for questions, and a renderer registry.
`Question` in `src/types/survey.ts` is a union keyed by type. Each variant carries its own config: single and multi have options, number has `min/max`, text has `placeholder`. `QuestionRenderer` switches on `question.type` and TS narrows the type automatically inside each case. There's an **exhaustive check** (never) in the default branch — adding a new type and forgetting to handle it in the renderer becomes a compile error, not a runtime surprise.

Each field component (`TextQuestionField`, `NumberQuestionField`, ...) lives in its own file and takes the narrow type it needs. Adding a matrix question later should be one new file plus one case in the renderer.

### Dynamic Zod schema.
Questions come from the backend at runtime, so the validation schema has to be built at runtime too. `buildSurveySchema(questions)` in `src/lib/build-survey-schema.ts` maps each question to a **Zod rule** and produces one `z.object({ [question.id]: rule })`. The key is the question id — which is also what **RHF** stores the value under, so the schema and the form line up with no glue code.

### Why Controller and not register.
register works with native inputs (it passes a ref down). The shadcn `Checkbox` and `RadioGroup` are custom components that take `value/onChange` (or `checked/onCheckedChange`), not ref. So the **wizard** uses `Controller` for every field, which works with both. register is still a perfectly fine choice for a normal, fixed form — this is a case where the components dictate the API.

### SurveyWizard as a black box.
The wizard owns currentIndex and the form state. From the outside it only needs `questions`, `allowBack`, `isSubmitting`, and an `onFinish(answers)` callback. `SurveyRunner` doesn't know anything about steps or answers.

The reason: the admin constructor will need a **"Preview" mode** — render the same wizard with draft questions, without saving anything. If state lived in SurveyRunner or in a global store, preview would either leak answers between runs or require duplicating the wizard logic. As a black box, preview is just `<SurveyWizard questions={draft} onFinish={closeModal} />`.

### Validation only on the current question.
Pressing Next runs `form.trigger(currentQuestion.id)`, not `form.trigger()`. Validating the whole form on every step would show errors for questions the user hasn't reached yet. On the last step, `form.handleSubmit(onFinish)()` runs everything one final time.

**mode:** `"onTouched"` on useForm — the field doesn't show an error until the user touches it, then validates on every change.

## Project structure
```
src/
  components/
    survey/             wizard, question fields, renderer
    ui/                 shadcn primitives (generated)
  hooks/                useSurveys, useSurvey, useSubmitResponse
  lib/                  delay, buildSurveySchema, utils
  mocks/                fake surveys and responses
  pages/
    admin-pages/        /dashboard/surveys
    public-pages/       /survey/:publicId
  types/                domain types (Question, Survey, ...)
```

## Roadmap

- Admin constructor: question list, palette, inspector, drag & drop
- Preview mode in the constructor (uses the same SurveyWizard)
- Conditional logic: jump / end / redirect based on answers
- Markdown in question titles and descriptions, image uploads
- Autosave wizard draft to localStorage
- Deploy

## Commit style

Commits follow [Conventional Commits](https://www.conventionalcommits.org/): `feat` for user-visible behavior, `chore` for infrastructure (types, mocks, config), `docs` for README changes.

## License

**MIT**