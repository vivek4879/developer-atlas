# Travel Journal

Travel Journal is a React app that displays a list of travel entries, each with
a photo, a place, dates, and a short description. Every entry is rendered by the
same reusable component, created from an array of data. It is part of
[Developer Atlas](../../README.md), my collection of projects from the
Scrimba Fullstack Developer Path.

![Travel journal with a coral header and three entries for Mount Fuji, the Sydney Opera House, and Geirangerfjord, each with a photo, country, dates, and description](./screenshots/travel-journal.png)

## What I learned

1. Why reusability matters in React
2. Passing data to components with props
3. Creating components from an array of data

## Current features

- Built with React and Vite
- Describes every entry as an object in an array of data
- Renders one reusable `SingleEntry` component per entry with `map()`
- Passes each entry's details to the component as props
- Gives each rendered entry a unique `key`
- Destructures props in the component parameters
- Styled with plain CSS using Flexbox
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
│   └── favicon.svg
├── screenshots/
│   └── travel-journal.png
├── src/
│   ├── assets/
│   │   ├── globe.png
│   │   └── marker.png
│   ├── components/
│   │   ├── Entry.jsx
│   │   ├── Header.jsx
│   │   └── SingleEntry.jsx
│   ├── data/
│   │   └── data.js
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
- `data/data.js` exports an array of entry objects. Each one has an `id`, an
  image, a title, a country, a Google Maps link, dates, and a description.
- `App.jsx` renders `Header` and passes the array to `Entry` as the `entries`
  prop.
- `Entry.jsx` maps over `entries` and renders one `SingleEntry` for each,
  using the entry's `id` as the `key`.
- `SingleEntry.jsx` receives one `entry` as a prop and displays its photo,
  location, title, dates, and text. Adding a new journal entry only means
  adding a new object to the data, with no changes to the components.
- `index.css` holds the global styles, such as the font and the border around
  the journal. `App.css` holds the styles for the header and the entries.

## Planned improvements

- Add a form for creating new entries
- Save entries so they persist between visits
- Replace the remote entry photos with local images
- Make the layout responsive

## Author

Created by Vivek.
