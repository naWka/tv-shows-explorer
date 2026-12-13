---
paths:
  - "server/**"
  - "contract/**"
---
# Platform — own server

Simple Architecture on a site with its own server in one repository. The core is in `sa-*.md`.

- **Three folders: `src/` — the site, `server/` — the server, `contract/` — the types between them.**
  The site does not import `server/`, the server does not import `src/`; shared types live only in
  `contract/`. *Why:* change a field of a response — the site will not build until it is fixed.
- **The same chain: route → task → `libs` and stores.** A route (`routes/`) parses the request, calls
  one task and picks the response code by its outcome — like a presenter. A task (`tasks/`) knows
  nothing of `req`, `res` and `fetch`. `libs/<service>/` hides a foreign service's format. `stores/` —
  data, reached only through the store's functions (next rule). *Why:* the same words on the site and
  on the server, and the business logic does not depend on the framework.
- **A server store is a database, as on the site (`sa-store.md`):** an object in memory and functions
  that read, write and delete by key, nothing else. Whether to add, in what order, how long a value
  lives, what the key is — a task decides. *Why:* a check inside a store is business logic that no task
  shows, and the next task that needs it a little differently has to edit the store.
- **Who is calling: the route takes the token out of the request, the task finds the user.** The route
  passes the token as an argument (`addFavorite(token, showId)`); the task looks up the session in its
  store and, if there is none, returns the `unauthorized` reason, which the route answers with 401. No
  middleware that reads stores past a task. *Why:* the chain stays route → task → stores, and who may
  do what is decided by a task, not by the framework.
