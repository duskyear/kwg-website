# Kingwood AI Customer Service Proposal

## Goal

Add a first-version AI customer service layer to the existing KWG multilingual website.
The first release should help visitors ask product/company questions, guide them toward quote/contact actions, and capture leads when the answer is high risk or conversion-oriented.

## Current State

The site already has:

- a multilingual Next.js App Router front end
- Supabase-backed CMS content
- a placeholder `Request a Quote` page and API route
- a floating contact assistant entry point

What it does not yet have:

- a real chat experience
- server-side session tracking for chat
- lead capture from chat
- Dify integration
- a knowledge backend UI

## Decision Summary

- Use Dify `Chatflow` as the AI runtime.
- Do not let the browser call Dify directly.
- Route all chat traffic through the app's own `/api/chat` route handler.
- Keep site session state separate from Dify `conversation_id` / `message_id`.
- Do not send full chat history from the browser in V1.
- Reset the Dify conversation when the page context changes.
- Keep Supabase / CMS as the content source of truth.
- Treat high-risk questions as routing problems, not prompt problems.

## Scope

### In Scope

- chat widget UI
- server-side chat session management
- Dify Chatflow integration
- risk routing and conversion gating
- lead capture and email notification
- request-quote form wiring
- chat logging and feedback storage
- locale-aware welcome text and quick actions

### Out of Scope

- knowledge backend admin UI
- CRM integration
- live human chat workspace
- order / inventory / after-sales automation
- webhook-based sync
- full tracing stack
- direct frontend-to-Dify requests

## Success Criteria

- Visitors can open a chat widget from public pages.
- Visitors can ask general company/product questions and receive a response.
- High-risk questions are routed to lead capture or contact actions.
- The system stores chat session and message records.
- The system stores lead records and can notify the sales owner.
- Page changes can restart the Dify conversation cleanly.
- The quote page no longer stays on a `501` placeholder.
- The implementation passes unit, component, route, typecheck, and build validation.

## Risks

- Dify API shape and conversation behavior can drift if the implementation assumes the wrong response contract.
- Session persistence in cookies must be handled on the server side to stay reliable.
- Risk routing can over-block if keyword rules are too broad.
- The first version has no knowledge admin UI, so knowledge content must come from existing CMS content or seeded operational data.
