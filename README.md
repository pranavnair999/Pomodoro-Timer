# Pomodoro Timer

[![CI](https://github.com/pranavnair999/Pomodoro-Timer/actions/workflows/ci.yml/badge.svg)](https://github.com/pranavnair999/Pomodoro-Timer/actions/workflows/ci.yml)

A focus timer built with plain JavaScript, HTML and CSS, with no runtime dependencies.

**[Live demo](https://pranavnair999.github.io/Pomodoro-Timer/)**

## Features
- Session intentions, an interruption tally and a daily focus log
- Drift-free timing, even in background tabs
- Focus, short break and long break cycle
- Custom durations and a daily session count, saved locally
- Audio chime, countdown in the tab title, keyboard shortcuts
- Light and dark themes, responsive layout

## Run it
```bash
npm start      # open http://localhost:8000
npm test       # needs Node 22
```

## Structure
```
src/core       timer logic (pure, tested)
src/services   storage and sound
src/ui         rendering
src/main.js    wiring
tests          unit tests
```
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for design decisions.

## License
[MIT](LICENSE)
