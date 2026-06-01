# Generative UI — AI Expense Tracker

An AI-powered expense tracker with AI-generated data and charting capabilities and a polished UI.

Key features
- Track expenses and persist them in a local SQLite database
- AI-powered data generation, insights and annotations using LangChain and OpenAI
- Interactive charts and a modern UI (built with Vite + React + TypeScript)
- Small server component (TypeScript) responsible for AI calls and DB access

Quick start

Prerequisites
- Node.js 18+ and npm
- An OpenAI API key (or other LLM credentials) set in environment variables

Install
1. Clone the repository (if you haven't already):
   git clone https://github.com/ritikanagpal4/Generative-ui.git

2. Install dependencies for the client:
   cd client
   npm install

3. Install dependencies for the server:
   cd ../server
   npm install

Running the app
- Client (UI):
  cd client
  npm run dev
  (Open http://localhost:5173 or the port printed by Vite)

- Server (TypeScript):
  Option A — run with ts-node (development):
    npx ts-node --loader ts-node/esm agent.ts

  Option B — compile and run:
    npx tsc
    node ./server/agent.js

  Note: The server expects a local SQLite database file (e.g. `expenses.db`). The project includes code to initialize a DB if it doesn't exist.

Environment variables
- Copy any example .env file or create a `.env` at the `server/` folder with secrets like:
  OPENAI_API_KEY=your_api_key

Project layout
- client/ — React + Vite frontend (TypeScript)
- server/ — TypeScript server and AI agent code

Contributing
- Open issues or PRs for bugs and features.
- Keep UI changes focused and tests/documentation updated where appropriate.

License
MIT
