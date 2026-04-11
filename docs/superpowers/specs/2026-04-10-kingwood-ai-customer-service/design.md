# Kingwood AI Customer Service Design

## Architecture

The system is split into four layers:

1. **Website front end**
   - chat launcher / panel
   - quick actions
   - lead form
   - handoff card
   - quote and contact CTAs

2. **Application control layer**
   - session creation and persistence
   - locale and page context
   - risk routing
   - Dify request mapping
   - Dify response post-processing
   - lead capture
   - feedback capture
   - logging and fallback behavior

3. **Dify Chatflow**
   - model selection
   - retrieval
   - workflow branching
   - answer generation
   - suggested follow-up questions

4. **Supabase data layer**
   - chat session records
   - chat message records
   - lead records
   - feedback records
   - existing CMS content

## Existing Codebase Fit

The feature should fit the current app instead of introducing a parallel shell.
The existing public site already has:

- locale-aware routing under `src/app/[locale]`
- a floating contact assistant entry point in `src/components/site/floating-contact-assistant.tsx`
- a placeholder quote page at `src/app/[locale]/pages/request-quote/page.tsx`
- a placeholder quote API at `src/app/api/request-quote/route.ts`
- a Supabase-backed CMS and language system

The new work should reuse those surfaces instead of replacing them.

## Key Files to Add

- `src/components/chat/chat-widget.tsx`
- `src/components/chat/chat-panel.tsx`
- `src/components/chat/chat-input.tsx`
- `src/components/chat/chat-lead-form.tsx`
- `src/components/chat/chat-handoff-card.tsx`
- `src/hooks/use-chat-widget.ts`
- `src/lib/chat/session.ts`
- `src/lib/chat/risk-routing.ts`
- `src/lib/chat/page-context.ts`
- `src/lib/chat/welcome-messages.ts`
- `src/lib/chat/transform.ts`
- `src/lib/dify/client.ts`
- `src/lib/dify/types.ts`
- `src/lib/dify/mapper.ts`
- `src/app/api/chat/route.ts`
- `src/app/api/chat-session/route.ts`
- `src/app/api/chat-lead/route.ts`
- `src/app/api/chat-feedback/route.ts`
- `src/app/api/request-quote/route.ts`

## Data Model

### `chat_sessions`

Stores one site-side chat session.

Fields:

- `id`
- `locale`
- `entry_page_url`
- `entry_page_type`
- `current_page_url`
- `current_page_type`
- `current_product_slug`
- `dify_conversation_id`
- `last_dify_message_id`
- `lead_submitted`
- `status`
- timestamps

### `chat_messages`

Stores the user and assistant message stream for the site-side session.

Fields:

- `id`
- `session_id`
- `role`
- `content`
- `detected_intent`
- `risk_level`
- `page_url`
- `page_type`
- `product_slug`
- `dify_message_id`
- `raw_provider_payload`
- timestamp

### `chat_leads`

Stores conversion records from chat and quote flows.

Fields:

- `id`
- `session_id`
- `locale`
- `name`
- `email`
- `company`
- `phone`
- `country`
- `inquiry_type`
- `requirement`
- `page_url`
- `source`
- `status`
- timestamp

### `chat_feedback`

Stores like / dislike feedback for a Dify answer.

Fields:

- `id`
- `session_id`
- `dify_message_id`
- `rating`
- `comment`
- timestamp

## Session Strategy

- The browser keeps a site session cookie.
- The app creates or reuses a Supabase `chat_sessions` record from that cookie.
- The site session id is not the same as Dify's `conversation_id`.
- V1 does not send full history from the browser.
- Same-page follow-up messages may reuse the same Dify conversation.
- Page type or product slug changes should restart the Dify conversation by default.

## Dify Strategy

- Use **Chatflow**, not Agent.
- Use **blocking** responses in V1.
- Store Dify `conversation_id` and `message_id` on the app side.
- Use suggested questions from the Dify response when available.
- Add annotation/retrieval support later only after the first chat loop is stable.

## Knowledge Strategy

The first version should rely on the current CMS content and curated operational content.
Do not build a knowledge admin UI in this phase.
Do not require dedicated KB tables to be populated for V1; they can be added later as optional scaffolding if the business needs them.

Future knowledge backend work can be layered in later through:

- external knowledge API
- knowledge sync jobs
- content metadata filters

## Risk Routing

Rules should run before Dify is asked.

High-risk categories include:

- quote / price / pricing
- delivery / lead time
- certification / compliance
- warranty / after-sales / claim
- OEM / ODM / custom project questions

If a message is high risk:

- do not free-form answer the question
- show a guarded response
- show lead/contact actions
- log the event

If a message is medium risk:

- allow Dify to answer
- add quote/contact actions
- optionally show a lead form

If a message is low risk:

- allow the normal Dify response
- show suggested follow-up actions when useful

## Error Handling

- Dify timeout or transport failure should return a safe fallback response and a contact/lead action.
- Lead submission failures should surface a clear retryable error.
- Request quote should be implemented as a thin wrapper over the same lead flow.
- The UI should never rely on a successful Dify call to stay usable.

## Validation Strategy

Validate at four levels:

1. pure function tests for risk routing and page-context rules
2. route tests for chat / lead / quote flows
3. component tests for the widget and launcher behavior
4. app-level checks for typecheck, lint, build, and a browser smoke test
