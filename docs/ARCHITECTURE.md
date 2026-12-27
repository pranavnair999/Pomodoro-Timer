# Architecture

`main.js` is the only file that connects the layers.

| Layer | Responsibility |
|---|---|
| `core/` | Pure state transitions; time is passed in, so tests need no mocks |
| `services/` | Browser side effects: storage and audio |
| `ui/` | Draws state into the DOM |

Flow: event → core returns new state → save → render.

## Decisions
- **Deadline, not countdown.** Background tabs throttle intervals, so time left is computed from `endsAt`.
- **No framework or build step.** The app is small enough that native ES modules are clearer.

## Known limits
- A running timer is not restored after a page reload.
- The daily count resets on reload after midnight, not while the page stays open.
