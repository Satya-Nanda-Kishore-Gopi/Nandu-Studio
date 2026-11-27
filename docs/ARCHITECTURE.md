# Nandu Studio — Initial Architecture

## Application shape

Nandu Studio is a local-first desktop application. Electron hosts the desktop window; React renders the user interface. Media processing is separated from UI presentation so heavy operations can run without freezing the interface.

## Initial technology choices

- Electron: desktop window, operating-system integration, packaging
- React + TypeScript: renderer UI and reusable editing panels
- electron-vite: development and build pipeline
- FFmpeg: planned video/audio decoding, filtering, and encoding
- OpenCV + Pillow: planned image-processing capabilities
- SQLite: planned local project metadata and preferences

These are architectural choices, not claims that all engines or features are implemented in this initial scaffold.

## Process boundaries

### Main process

Owns application lifecycle, native windows, dialogs, filesystem permissions, and carefully validated IPC handlers.

### Preload

Exposes a narrow, explicit API to the renderer. Do not expose Node.js APIs, unrestricted filesystem access, or generic IPC methods.

### Renderer

Contains React components and user interaction. It must not directly access Node.js or privileged operating-system APIs.

### Processing layer (planned)

Media operations will be isolated behind typed services. FFmpeg should be invoked with argument arrays (not shell-concatenated user input), validated paths, progress reporting, cancellation, and safe temporary-file handling.

## Security baseline

- contextIsolation enabled
- nodeIntegration disabled
- sandbox enabled
- strict IPC allowlist
- validate all IPC arguments in the main process
- treat imported media and project files as untrusted input
- preserve originals; use non-destructive edits where possible
- do not commit user media, credentials, API keys, or generated binaries

## Data and project model (planned)

Projects should store references to source media and a non-destructive edit decision structure. Avoid embedding large source media in project metadata. Use managed cache and render directories with clear cleanup controls.

## Platform strategy

Initial release target: Windows 10/11 64-bit. macOS and Linux packaging can be added after core workflows and hardware requirements are validated.
