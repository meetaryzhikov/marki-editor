# Marki Editor

A modern desktop Markdown editor built with Vite, React, TypeScript, and Tauri.

## Features

- **Desktop Application**: Cross-platform desktop app using Tauri
- **Markdown Editing**: Live editor with syntax highlighting
- **Preview Panel**: Real-time Markdown preview
- **File Management**: Sidebar for file navigation
- **Modern UI**: Clean interface built with Tailwind CSS
- **Type-Safe**: Full TypeScript support with strict mode
- **Code Quality**: ESLint and Prettier for consistent code

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Desktop**: Tauri (Rust-based)
- **Linting**: ESLint + Prettier
- **Build**: Vite bundler

## Prerequisites

- Node.js 18+
- Rust (for Tauri)
- Git

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/marki-editor.git
   cd marki-editor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development

### Web Version
```bash
npm run dev
```
Opens at http://localhost:1420

### Desktop Version
```bash
npm run tauri:dev
```
Launches the desktop application

## Building

### Web Build
```bash
npm run build
```

### Desktop Build
```bash
npm run tauri:build
```

## Code Quality

- Lint: `npm run lint`
- Format: `npm run format`

## Project Structure

```
marki-editor/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── EditorPanel.tsx
│   │   └── PreviewPanel.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── src-tauri/
│   ├── src/
│   │   └── main.rs
│   ├── Cargo.toml
│   └── tauri.conf.json
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License