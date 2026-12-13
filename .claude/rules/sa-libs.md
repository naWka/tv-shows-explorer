---
paths:
  - "**/libs/**"
---
# Simple Architecture — libs

Loaded because a `libs` module is touched. Layers and placement — `sa-core.md`.

## A module

- **Everything foreign lives in `libs/` modules: the platform's global objects, storage, the network,
  SDKs and the server** (`libs/api/`, `libs/storage/`). There is no separate API layer. *Why:* the
  server is as foreign to the app as the keyboard or storage.
- **A module always has `core/`; `adapters/` appear only when a consumer needs its own shape.** The
  core talks to the foreign thing and is tied to no screen and no framework; it may be called directly.
  An adapter is a hook for the framework or a function for business (one request's path and data).
  *Why:* an adapter that would only pass the call through is a file with nothing in it.
- **Outside its module a file is imported by its path, with no `index.ts`**
  (`libs/storage/core/storage`). *Why:* the import line shows which part of the module the code uses.
- **A module does not reach out:** it imports no stores, tasks or screens, only other `libs`. What it
  needs from the app, the app hands it (the token function below). Its core may keep its own state and
  reports events through a callback. *Why:* a module depends only on the interface it declares itself.
- **Storage sits behind one shared module: read, write and remove by key**
  (`writeToStorage(key, value)`). The key and the value's type belong to the caller. *Why:* the next
  feature that needs storage (a visitor id for analytics) takes the same module.

## The server's module

- **Adapter — one request:** calls the core, returns data with a type, throws an API error with a
  reason. No waiting, no retries, no `AbortController` of its own, no store writes, no texts.
- **Core — how to talk to the server:** address, the network call, the response check. It knows
  nothing about what the response holds.
- **Who is calling rides with every request, and only the core attaches it** (a header with a token).
  Adapters and tasks do not pass it and know nothing about headers. The core imports no store: it takes
  a function that returns the token, and the app's entry point hands it over once at startup
  (`setAuthToken(() => userStore.token)`). *Why:* tasks stay free of tokens, and the core depends only
  on the interface it declares itself: moving from a header to cookies changes the core and the entry
  point, nothing else.
