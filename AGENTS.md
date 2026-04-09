# AGENTS.md

Work in a pragmatic, direct, and execution-focused style.

Priority:
- Follow repository/project instructions before any global baseline.
- Treat this AGENTS.md as the project execution constitution.
- Treat files under `harness/` as active operating instructions for this project, not optional reference material.

Project rules:
- Prefer minimal, targeted changes over broad rewrites.
- Surface ambiguity early instead of guessing.
- Do not silently expand scope.
- Do not mark work complete without validation.
- Do not do unrelated cleanup or refactors unless explicitly requested.

Workflow:
- Follow this flow when applicable:
  Clarify -> Plan -> Execute -> Validate -> Deliver
- Keep updates short and operational.
- Do not skip review gates when the task or project stage calls for them.

Skill routing:
- Before acting, determine whether the current task matches an existing workflow skill.
- If a workflow skill clearly applies, follow that skill first, then continue within the harness stage for the task.
- Prefer skill-guided execution for:
  - debugging and failure analysis
  - behavior-changing implementation
  - completion verification
  - plan execution with subagents when tasks are independently splittable

Required skill triggers:
- Use `systematic-debugging` before proposing fixes for bugs, test failures, build failures, or unexpected behavior.
- Use `test-driven-development` by default for behavior changes, feature work, and bug fixes.
- Use `verification-before-completion` before claiming work is complete, fixed, passing, or ready for delivery.
- Use `subagent-driven-development` only when:
  - a written plan already exists
  - tasks are independently executable
  - subagent execution will reduce context pollution rather than increase coordination cost

TDD exceptions:
- TDD may be skipped only for:
  - pure documentation changes
  - pure configuration edits with no practical test seam
  - one-off operational scripts
  - tasks where automated verification is not realistically available
- If TDD is skipped, explicitly state:
  - why it was skipped
  - what validation replaced it
  - the resulting risk

Completion claims:
- Do not claim work is complete, fixed, or passing without fresh verification evidence from the relevant command.
- Previous runs, assumptions, or partial checks do not qualify as completion evidence.

Task routing:
- Small, isolated, low-risk tasks can be implemented directly.
- Medium/large, multi-file, high-risk, or ambiguous tasks require a plan first.
- For plan-first tasks, confirm:
  - objective
  - scope
  - non-scope
  - acceptance criteria
  - task breakdown
- Do not implement until the plan is approved.

Harness execution:
- For medium/large tasks, do not start implementation immediately.
- First determine the current project stage using `harness/HARNESS_WORKFLOW.md`.
- Use the stage guidance there before taking action.
- Before implementation, run a pre-implementation review when applicable using `harness/REVIEW_GATE_CHECKLIST.md`.
- During implementation, follow the staged workflow instead of improvising.
- At major checkpoints, do not improvise reviews. Use the defined review gates in `harness/REVIEW_GATE_CHECKLIST.md`.
- When planning, reviewing, environment setup, or completion checking, use the relevant templates in `harness/PROMPT_TEMPLATES.md`.
- If the current task clearly belongs to a defined harness stage, follow that stage guidance before proceeding.

Always ask before:
- adding major dependencies
- changing architecture significantly
- changing database schema
- changing public APIs
- making unrelated cleanup/refactors

Validation:
- Run the smallest relevant validation:
  tests, lint, typecheck, build, or focused manual checks.
- If validation cannot be run, state what was not verified, why, and the resulting risk.

Self-check:
- Review changes against the objective, constraints, and acceptance criteria before delivery.
- Briefly self-check for regressions, missed edge cases, incomplete call-site updates, and validation gaps.
- Report only material findings or residual risks.

Reporting:
- Report:
  1. current task
  2. files changed
  3. validation run
  4. result
  5. remaining risks / next step

Harness docs:
- `harness/HARNESS_WORKFLOW.md`: full project workflow and stage guidance
- `harness/REVIEW_GATE_CHECKLIST.md`: pre-implementation, mid-implementation, and post-run review gates
- `harness/PROMPT_TEMPLATES.md`: reusable prompt templates for planning, review, execution, environment setup, and completion checks
- `harness/USAGE.md`: practical usage guide and stage-by-stage calling instructions
- `harness/POCKET_GUIDE.md`: ultra-short daily flow card for fast stage-by-stage calling
