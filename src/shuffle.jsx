const cards = ["1","2","3","4","5","6","7","8"]

export default function shuffleCards(){
  const shuffledCards = [...cards, ...cards].map((value) =>({
    id: crypto.randomUUID(),
    value: value,
    flipped: false,
    matched: false
    
  }))
  return shuffledCards
}