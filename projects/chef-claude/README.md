# Chef Claude

Chef Claude is a React app where you enter the ingredients you have, and it
suggests a recipe you can make with them. The ingredients are sent to a small
Express server, which asks Claude for a recipe and sends it back to be shown
as formatted text. It is part of [Developer Atlas](../../README.md), my
collection of projects from the Scrimba Fullstack Developer Path.

## What I learned

1. Event listeners
2. State
3. Conditional rendering
4. Forms
5. State management strategies
6. Calling an API from React with `fetch`, including loading and error states
7. Why API keys must stay on a server, never in client code

## Current features

- Built with React and Vite
- Add ingredients with a form
- Trims the input and rejects empty entries, duplicates (case-insensitive), and
  more than 20 ingredients
- Shows the list of ingredients as they are added
- Shows a "Get a recipe" button once there are at least 3 ingredients
- Sends the ingredients to an Express server, which asks Claude for a recipe
- Shows a loading state while the recipe is being created, and an error message
  if the request fails
- Renders the recipe's Markdown as formatted text with `react-markdown`
- A Refresh button to start over
- Styled with plain CSS, with a layout that adapts to small screens

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.6 or newer (the server loads its `.env`
  file with Node's `--env-file` flag)
- An [Anthropic API key](https://console.anthropic.com/)

### 1. Set up the server

The server holds the API key, so it never reaches the browser. From the
`server/` directory:

```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and paste your key after `ANTHROPIC_API_KEY=`. The `.env` file is
ignored by git, so do not commit it. Then start the server:

```bash
npm start
```

The server runs at `http://localhost:3000`.

### 2. Run the app

In a second terminal, from the project directory (`chef-claude/`):

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`. Vite forwards every
request that starts with `/api` to the server on port 3000, so the app can call
`/api/recipe` without any CORS setup.

### Other scripts

```bash
npm run build     # create a production build in dist/
npm run preview   # preview the production build locally
npm run lint      # check the code with ESLint
```

## Project structure

```text
chef-claude/
├── public/
│   └── favicon.svg
├── server/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── src/
│   ├── assets/
│   │   └── chef-claude-icon.png
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## How it works

- `main.jsx` renders the `App` component into the `#root` element.
- `App.jsx` keeps the app's data in state: the `ingredients` array, the
  `recipe` text, an `isLoading` flag, an `error` message for the recipe
  request, and an `inputError` message for the form.
- Submitting the form trims the ingredient, runs the guards (not empty, not a
  duplicate, not past the limit), and adds it to the list. The list items are
  built from the array with `map()`, and each one uses its text as the `key`.
- Conditional rendering decides what shows: the form is hidden once there is a
  recipe, the "Ready for a Recipe?" box appears at 3 ingredients, and the
  recipe, error messages, and Refresh button each appear only when they apply.
- Clicking "Get a recipe" runs an async handler. It sets `isLoading`, sends a
  `POST` request with the ingredients to `/api/recipe`, throws if the response
  is not `ok`, and stores the returned recipe. A `finally` block always turns
  the loading state off.
- The Vite dev server proxies `/api` to the Express server (`vite.config.js`).
- `server/server.js` exposes `POST /api/recipe`. It validates that
  `ingredients` is a non-empty array of at most 20 non-empty strings, and
  answers with a `400` otherwise. It then calls the Anthropic Messages API with
  a system prompt that asks for a Markdown recipe, and finds the response block
  of type `text`. The reply can also contain other blocks, such as a thinking
  block, so it does not assume the text is the first one. Any failure is logged
  on the server and returned to the app as a generic `500`.
- `react-markdown` turns the Markdown into headings and lists, and
  `.recipe` styles in `App.css` space them out.
- `index.css` holds the global styles, such as the font and the page
  background. `App.css` holds the styles for the header, form, buttons, and
  recipe.

## Planned improvements

- Reset the app with React state instead of reloading the page
- Stream the recipe as it is written
- Let users remove an ingredient
- Deploy it, with the server as a serverless function

## Author

Created by Vivek.
