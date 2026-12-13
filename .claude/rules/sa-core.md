# Simple Architecture — core

Universal rules: no screens, data or libraries of any one project. Three levels of rules:

- Core — `sa-*.md`: true for any project. This file is always loaded; each layer's file loads
  with that layer's files (`sa-view`, `sa-presenter`, `sa-task`, `sa-store`, `sa-libs`).
- Platform — `platform-*.md`: true for any project on that platform (web, own server).
- Project — the project section of `CLAUDE.md`: which library, folder, alias or deploy carries a
  rule out here. Feature decisions — in a comment next to the code that carries them out.

## Layers: who calls whom

```mermaid
flowchart TD
  V[View] -- event --> P[Presenter]
  P -- calls and awaits the outcome --> T[Task]
  T -- request --> A["libs: the server's module"]
  A --> S[(Server)]
  T -- puts data --> St[(Store)]
  St -. presenter reads .-> P
  P -. one setter call .-> St
  P --> L["libs: other modules"]
  T --> L
```

One chain, no link is skipped: a view does not call a task or `libs`, a presenter does not go to the
server's module, a store goes nowhere. On the way back the view gets ready data and actions from its
presenter.

**Arrows point from what changes often to what changes rarely, never back.** Markup changes more often
than business rules: a new kind of loan always brings a new screen, but a form is redesigned with no
new rules. So the view depends on the presenter, the presenter on tasks, tasks on `libs` and stores.
Nobody depends on code that changes often. *Why:* a dependency on an often-changing file adds its
edits to yours.

| Layer | Its job | Not in it |
| --- | --- | --- |
| **View** | Markup | Hooks other than one `usePresenter()`; logic; imports of tasks and `libs` |
| **Presenter** | Calls tasks on events, reads stores, makes a one-setter action itself, derives data, holds action and UI state, drives the environment | Network calls, server types, the server's `libs` module, the platform's global objects |
| **Task** | One use case end to end: calls `libs` (the server among them), puts data several places need into stores, returns an outcome (with data only its caller needs) | React, network calls, the server's response format, UI texts, errors thrown outward |
| **`libs` module** | Talks to something foreign: the platform's global objects, storage, the network, an SDK, the server. `core/` always, `adapters/` when a consumer needs its own shape | Imports of stores, tasks and screens |
| **Store** | Holds source data that several places need: fields and setters | Logic; imports of tasks, the server's `libs` module or other stores; derived data; loading flags |

- **Presenter and task know nothing extra about each other:** the presenter does not know how the
  network and the action work, the task does not know how the screen is built. *Why:* a task can be
  called from any screen and tested without React.
- **Server addresses and format do not leave the server's `libs` module.** *Why:* the server changes —
  only that module changes.

## Where things live

```
app/                  the root: screens by address, its presenter runs the startup tasks
ui-kit/               atoms
components/           components needed by two or more screens
screens/<name>/
  <Name>.tsx          the screen's view
  (logic)             usePresenter.ts, hooks use<Name>.ts, tasks/ — subfolder name: project section
  <Block>/            a block of the screen: the same kind of folder with its own logic and children
  components/         components needed by several blocks of the screen
  stores/             stores needed only by this screen
tasks/, hooks/        tasks and hooks needed by two or more screens
stores/               stores needed by two or more screens
libs/<module>/        foreign things: core/ always, adapters/ when a consumer needs its own shape
types/                own types: task outcomes
```

- **Code lives next to whoever uses it.** Needed in one place — it sits with its owner: a component
  right in the owner's folder, a task in the owner's `tasks/`, a hook next to the owner's presenter.
  Needed by a second place — it moves to their nearest common folder (`components/`, `tasks/`, hooks, `stores/`).
  Needed by two screens — to the source root. *Why:* shared code appears only when two really need it.
- **A component and a screen are folders:** `<Name>/<Name>.tsx` with its styles, its children and its
  logic next to it. The logic folder appears with the first logic file; a screen always has a
  presenter. *Why:* everything that belongs to a component moves with its folder.
- **Imports go only up the tree:** own children and `components/` and `stores/` of any folder above. Never reach into
  another component's folder for its children. *Why:* the tree shows who uses whom.
- **Outside its own subtree a component folder exports only its component.** Anything else taken from
  it (a hook, a helper, a type) is a signal that dependencies point the wrong way: the shared piece
  belongs in a common folder higher up.
- **Own tree — relative paths; shared layers of the source root — through an alias,** one per layer.
  *Why:* the path to a layer does not depend on folder depth and does not break when a folder moves.

## Texts, types, file size

- **UI texts live in one locale module** (where — project section). Keys are grouped by component; a
  text with a substitution is a function. The view takes a ready text itself; a text with a
  substitution, or one chosen by a task outcome, is picked by the presenter. Atoms get texts through
  props. Tasks, the server's module and the server return the error's reason, never a phrase. *Why:* a
  new language is one translated file.
- **Data types live apart from code,** in files with only `type` and `interface`: own types (task
  outcomes) in `types/`. Props types — in the component's file. A foreign service's types do not leave
  its `libs` module.
- **A code file is at most 120 lines;** a task that does not fit becomes a folder `tasks/<name>/`.
  *Why:* longer is the signal that it is time to split.
