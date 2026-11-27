# Nandu Studio

**One Studio. Every Creative Tool.**

Nandu Studio is an ambitious, local-first desktop creative suite for video, photo, audio, and AI-assisted workflows.

## Current status

This repository contains the initial desktop application foundation. The first milestone establishes the Electron + React + TypeScript shell and a working creative-suite home screen. Editing engines and professional tools will be implemented in stages; features will only be described as complete after they work and are tested.

## Planned studios

- **Video Studio** — multi-track timeline, filters, effects, transitions, titles, typography, color grading, audio controls, and export.
- **Photo Studio** — layers, masks, filters, retouching, color adjustments, and image export.
- **Audio Studio** — waveform editing, multi-track mixing, cleanup, effects, and export.
- **AI Creative Lab** — optional AI-powered enhancement and assistance.
- **Media Workspace** — local asset library and project management.

## Technology

- Electron for the Windows desktop shell
- React + TypeScript for the interface
- electron-vite for development and packaging
- FFmpeg for planned media processing
- OpenCV and Pillow for planned image-processing capabilities
- SQLite for planned local project metadata

## Development

Requirements: Node.js 20.19+ or 22.12+, and npm.

```bash
npm install
npm run dev
```

Build a distributable package:

```bash
npm run build
npm run package
```

## Security principles

The renderer runs with context isolation, sandboxing, and Node integration disabled. Privileged desktop capabilities must be exposed through a narrow preload bridge and validated IPC handlers.

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## License

No license has been selected yet. All rights are reserved unless a license is added to this repository.
