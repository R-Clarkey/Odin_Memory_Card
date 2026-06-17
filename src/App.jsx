import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import shuffleCards from './shuffle.jsx'
import Board from './components/Board.jsx'
import Options from './components/Options.jsx'


function App() {
  const [cards, setCards] = useState([])
  const [firstChoice, setFirstChoice] = useState(null)
  const [secondChoice, setSecondChoice] = useState(null)
  const [choiceLocked, setChoiceLocked] = useState(false)
  const [movesMade, setMovesMade] = useState(0)
  const [pairsFound, setPairsFound] = useState(0)

  useEffect(() =>{
    setCards(shuffleCards())
  }, [])

  useEffect(() => {
    console.log(cards)
    if (firstChoice && secondChoice) {
      setChoiceLocked(true)
      setMovesMade((m) => m + 1)
      if (firstChoice.value === secondChoice.value) {
        setPairsFound((p) => p + 1)
        setCards((prev) =>
          prev.map((c) =>
            c.value === firstChoice.value ? { ...c, matched: true } : c
          )
        )
        handleReset()
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstChoice.id || c.id === secondChoice.id ? { ...c, flipped: false } : c
            )
          )
          handleReset()
        }, 1000)
      }
    }
  }, [firstChoice, secondChoice])

  const handleFlip = (card) =>{
    console.log(card)
    if(choiceLocked || card.flipped || card.matched) return
    setCards((prev) => prev.map((c) => c.id === card.id ? {...c, flipped: true} : c))
    if (!firstChoice) setFirstChoice(card)
      else setSecondChoice(card)
  }

  const handleRestart = () =>{
    console.log("Restart")
    setCards(shuffleCards())
    setFirstChoice(null)
    setSecondChoice(null)
    setChoiceLocked(false)
    setMovesMade(0)
    setPairsFound(0)
  } 

  const handleReset = () =>{
    setFirstChoice(null)
    setSecondChoice(null)
    setChoiceLocked(false)
  }


  return (
    <div id='app'>
      <div id='board-container'><Board cards={cards} onFlip={handleFlip}/></div>
      <div id='options-container'><Options movesMade={movesMade} pairsFound={pairsFound} handleRestart={handleRestart} /></div>
    </div>
  )
}

export default App
