import { Header } from './components/Header'
import { Play } from './components/Play'
import './App.css'

function App() {

  return (
    <>
      <Header date="2026-10-12" />
      <main>
        <Play centerLetter="A" outerLetters={["B", "C", "D", "E", "F", "G"]} />
      </main>
    </>
  )
}

export default App
