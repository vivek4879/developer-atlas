# Travel Journal

Travel Journal is a React app that displays a list of travel entries, each with
a photo, a place, dates, and a short description. Every entry is rendered by the
same reusable component, created from an array of data. It is part of
[Developer Atlas](../../README.md), my collection of projects from the
Scrimba Fullstack Developer Path.

## What I learned

1. Why reusability matters in React
2. Passing data to components with props
3. Creating components from an array of data

## Current features

- Built with React and Vite
- Uses a single reusable `Entry` component for every journal entry
- Passes each entry's details to the component as props
- Renders the list of entries from an array of data
- Styled with plain CSS
- Uses ES modules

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
travel-journal/
├── public/
├── src/
│   ├── assets/
│   ├── components/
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
- Each journal entry is described by an object in an array of data.
- The array is mapped to one component per entry, so adding a new entry only
  means adding a new object to the data.
- Each entry's details are passed to the component as props, which keeps the
  component reusable and free of hard-coded content.

## Planned improvements

- Add a form for creating new entries
- Add links to each place on a map
- Save entries so they persist between visits
- Make the layout responsive

## Author

Created by Vivek.
