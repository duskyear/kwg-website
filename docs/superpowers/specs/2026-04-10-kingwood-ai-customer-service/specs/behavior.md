# Functional Behavior

## 1. Chat Entry

- The public site shows a floating AI assistant launcher.
- The launcher opens a chat panel without leaving the page.
- The launcher is available on localized public pages.
- The current social-only contact affordance is replaced by chat-first behavior.

## 2. Session Behavior

- The first user message creates or reuses a site-side chat session.
- The site-side session id is stored separately from the Dify conversation id.
- The app may reuse the Dify conversation within one page context.
- If the user moves to a different page type or product page, the app should start a new Dify conversation by default.

## 3. Message Behavior

- The browser sends only the current message and page context in V1.
- The browser does not send the full chat transcript in V1.
- The server stores user and assistant messages.
- The server stores the Dify message id when Dify returns one.

## 4. Risk Routing

- High-risk keywords should suppress free-form answering.
- High-risk questions should show a guarded response and a conversion action.
- Medium-risk questions may still answer, but should add quote / contact actions.
- Low-risk questions should follow the normal Dify response path.

## 5. Quote and Lead Behavior

- The `Request a Quote` page should submit into the same lead system as the chat widget.
- The quote route should stop returning a `501` placeholder response.
- Lead submission should update the active session status to handoff.
- The lead path should notify the sales owner by email.

## 6. Locale Behavior

- The UI should follow the current locale.
- Quick actions and fallback text should be localized.
- If a localized answer is missing in content sources, the system may fall back to English.

## 7. Failure Behavior

- If Dify fails or times out, the UI should show a safe fallback response.
- A fallback response should still let the user continue to lead/contact actions.
- A lead submission failure should be recoverable without breaking the rest of the chat session.

