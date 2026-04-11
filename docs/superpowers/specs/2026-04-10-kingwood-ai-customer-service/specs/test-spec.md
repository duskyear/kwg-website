# Test Specification

## Unit Tests

1. `evaluateRisk` classifies quote / price / delivery / certification / warranty / OEM terms as high or medium risk.
2. `shouldResetConversation` resets on page-type change and product-slug change.
3. `getWelcomeMessageKey` returns page-appropriate copy keys.

## Route Tests

1. `POST /api/chat` returns a guarded response for high-risk input and does not require a Dify answer.
2. `POST /api/chat` stores a low-risk user message, returns an answer, and persists the Dify ids.
3. `POST /api/chat` creates a new conversation when the page context changes.
4. `POST /api/chat-lead` persists a lead and marks the session as handed off.
5. `POST /api/request-quote` accepts a quote submission and routes it into the same lead flow.
6. `POST /api/chat-feedback` stores a like / dislike record.

## Component Tests

1. The floating assistant launcher opens and closes cleanly.
2. The chat panel renders quick actions and a lead form state.
3. The widget keeps the public page usable even when chat is loading or in error state.

## Integration Checks

1. The widget appears on a localized public page.
2. The quote page submission is no longer a placeholder `501`.
3. The browser smoke test confirms the widget, lead path, and quote path all work together.

## Validation Commands

- `pnpm test`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`

