---
paths:
  - "**/usePresenter.ts"
  - "**/use*.ts"
---
# Simple Architecture — presenter

Loaded because a presenter or a hook is touched. Layers and placement — `sa-core.md`.

- **The presenter serves its view:** calls tasks on events, reads stores, derives data, holds action
  and UI state, drives the environment. No network calls, no server types, no imports of the server's
  `libs` module.
- **It calls a task and awaits its outcome,** then decides what to do: show an error, stop the loading,
  go to another screen. A text with a substitution, or one chosen by the outcome, is picked here.
- **An event calls its tasks right in its handler, one after another**
  (`onSubmit: () => { saveFilters(); loadOrders() }`), not through handler → state → effect → task.
  An effect that watches state starts no request; a block appearing is an event, and its effect with
  no dependencies may. *Why:* the handler shows the whole reaction, and state changed somewhere else
  cannot start a request by surprise.
- **An action of one setter call the presenter does itself** (`drawerStore.setIsOpen(true)`); anything
  longer — two setters, a check, a request — is a task. *Why:* a one-line task is a file that only
  forwards the call, and a longer action is a use case that another screen may need.
- **App start is an event too: the root's presenter runs the startup tasks** (restore the session) and
  draws the screens only after them. The entry point only wires modules together (hands the server's
  module its token function) and calls no tasks. *Why:* tasks are called from one kind of place, and
  the entry point stays assembly, not behaviour that nobody tests.
- **The environment is the presenter's job:** focus, scrolling, navigation, a pause while typing. A big
  piece of it goes to a hook next to the presenter (`use<Name>.ts`).
- **The presenter reaches the environment through what the framework and the language give** (a
  ref for focus and scrolling, a timer, the router's hook). Whatever touches the platform's global
  objects, storage, the network or an SDK lives only in `libs` (`sa-libs.md`). *Why:* a wrapper over
  the router would hide only the package name: screen and parameter types belong to the app, so the
  module would import the project's screen map, and navigation still could not be swapped in one file.
- **Action state (`isLoading`, `error`) and UI state (is a dialog open) are `useState` in the
  presenter, not a store.** *Why:* it is the state of one run on one screen; the store does not grow a
  flag for every request.
- **UI state that components in different branches need goes to a small store with only that field**
  (a button in the header opens a panel elsewhere: `drawerStore.isOpen`), not up to a common parent and
  down through props. *Why:* a small store is easy to extend, and only the components that read it
  re-render, while forwarding re-renders the whole chain and ties every link to a detail far below.
