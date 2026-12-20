# PromptWiz API

> **Status: early prototype.** This repo is an experimental scaffold (it mixes Node.js and Python entry points and has not been tested end to end). It is not maintained or production-ready; treat it as a starting point. Issues and pull requests are welcome.

## Description

API for generating and optimizing prompts for Large Language Models (LLMs).

## Architecture

Refer to the architecture document for details.

## Endpoints

- `/prompts/generate`: Generate prompts based on user intent.
- `/prompts/{prompt_id}`: Retrieve a specific prompt.
- `/llm_results`: Submit LLM results for a prompt.
- `/feedback`: Submit feedback for an LLM result.
- `/users/me`: Get current user information.
- `/users/register`: Register a new user.
- `/users/login`: Log in an existing user.
- `/models`: List supported LLM models.

## Tech Stack

- Backend: Node.js with Express
- Database: PostgreSQL
- LLM Interaction: Langchain

## Getting Started

1.  Install dependencies: `npm install`
2.  Configure environment variables (see `.env.example`).
3.  Run the server: `npm start` or `npm run dev` for development mode.

