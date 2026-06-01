# AI Expense Tracker

A modern React + TypeScript app for chatting with an AI assistant and visualizing expense data.

## Features

- Chat interface with AI assistant
- Tool integration for generating expense charts
- Data visualization using Recharts
- Styled with Tailwind CSS

## Project Structure

```
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── main.tsx
│   ├── type.ts
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── ChatContainer.tsx
│   │   ├── ChatInput.tsx
│   │   ├── ChatMessage.tsx
│   │   ├── ExpenseChart.tsx
│   │   └── ui/
│   │       ├── card.tsx
│   │       └── chart.tsx
│   └── lib/
│       └── utils.ts
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── eslint.config.js
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm

### Install dependencies

```sh
pnpm install
```

### Run in development

```sh
pnpm dev
```

### Build for production

```sh
pnpm build
```

### Preview production build

```sh
pnpm preview
```

### Lint

```sh
pnpm lint
```

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)
- [Lucide React Icons](https://lucide.dev/icons/)

## License

MIT
