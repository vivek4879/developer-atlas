# Chef Claude

Chef Claude is a React app where you enter the ingredients you have, and it
suggests a recipe you can make with them. It is part of
[Developer Atlas](../../README.md), my collection of projects from the
Scrimba Fullstack Developer Path.

## What I'm learning

1. Event listeners
2. State
3. Conditional rendering
4. Forms
5. State management strategies

## Planned features

- Built with React and Vite
- Add ingredients with a form
- Show the list of ingredients as they are added
- Show a button to get a recipe once there are enough ingredients
- Display the suggested recipe

## Getting started

### Prerequisite

- [Node.js](https://nodejs.org/) installed on your computer

### Run the app

From this project directory, install the dependencies and start the dev
server:

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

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
├── src/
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
- More will be added as the project is built.

## Planned improvements

- Fetch recipes from an AI service
- Render the recipe's Markdown as formatted text
- Make the layout responsive

## Author

Created by Vivek.