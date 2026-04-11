# Kingwood AI Customer Service Tasks

## Task 1: Add the data model and server primitives

Files:

- `supabase/schema.sql`
- `src/lib/supabase/server.ts` if any helper adjustment is needed
- `src/types/chat.ts`
- `src/types/lead.ts`
- `src/lib/chat/session.ts`
- `src/lib/chat/risk-routing.ts`
- `src/lib/chat/page-context.ts`
- `src/lib/chat/welcome-messages.ts`
- `src/lib/dify/types.ts`

Work:

- add chat session / message / lead / feedback schema
- define site-side session handling
- define risk evaluation rules
- define page context reset behavior
- define page-aware welcome text and quick actions
- define Dify request and response types
- do not require a knowledge admin UI or seeded KB tables for the first release
- treat `kb_faqs` and `kb_articles` as future scaffolding only

Validation:

- unit tests for risk routing and page context
- typecheck

## Task 2: Build the Dify client and chat API

Files:

- `src/lib/dify/client.ts`
- `src/lib/dify/mapper.ts`
- `src/app/api/chat-session/route.ts`
- `src/app/api/chat/route.ts`

Work:

- create or reuse a site chat session
- map the app request into a Dify Chatflow request
- store Dify `conversation_id` and `message_id`
- store user and assistant messages
- return the answer, suggested actions, and follow-up questions

Validation:

- route tests for low-risk and high-risk messages
- route test for page-change conversation reset

## Task 3: Build lead capture and quote wiring

Files:

- `src/app/api/chat-lead/route.ts`
- `src/app/api/request-quote/route.ts`
- `src/lib/mail/send-chat-lead.ts`
- `src/components/chat/chat-lead-form.tsx`
- `src/components/pages/request-quote-page.tsx`

Work:

- persist lead submissions
- mark the active chat session as handed off
- notify the sales contact by email
- replace the quote placeholder with real submission flow
- keep quote and chat lead handling on the same backend path

Validation:

- route tests for lead persistence
- route tests for quote submission

## Task 4: Build the front-end chat widget

Files:

- `src/hooks/use-chat-widget.ts`
- `src/components/chat/chat-widget.tsx`
- `src/components/chat/chat-panel.tsx`
- `src/components/chat/chat-input.tsx`
- `src/components/chat/chat-message-list.tsx`
- `src/components/chat/chat-message-item.tsx`
- `src/components/chat/chat-quick-actions.tsx`
- `src/components/chat/chat-handoff-card.tsx`
- `src/components/chat/chat-loading.tsx`
- `src/components/site/floating-contact-assistant.tsx`

Work:

- replace the current contact-assistant popover with the chat widget launcher
- render page-aware welcome text and quick actions
- support open / close / loading / answered / lead form / handoff / error states
- keep the widget present on public pages

Validation:

- component tests for launcher and panel behavior
- browser smoke test on a public page

## Task 5: Add response feedback and supporting UI text

Files:

- `src/app/api/chat-feedback/route.ts`
- `src/messages/en.json`
- `src/messages/zh.json`
- `src/messages/de.json`
- `src/messages/pl.json`

Work:

- record helpful / not-helpful feedback
- add locale-aware widget copy
- add locale-aware fallback text for guarded responses

Validation:

- route tests for feedback
- component tests for localized copy if needed

## Task 6: Verify the end-to-end flow

Files:

- none

Work:

- run the relevant test subset
- run typecheck and lint
- run a browser smoke test for the public pages
- confirm the chat widget, lead path, and quote path all behave as designed

Validation:

- `pnpm test`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`
