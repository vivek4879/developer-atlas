
import './App.css'

import Header from './components/Header.jsx'
import Entry from './components/Entry.jsx'
import data from './data/data.js'

function App() {
  return (
    <>
    <Header/>
    <Entry
    entries = {data}
    />
    </>
  )
}

export default App
