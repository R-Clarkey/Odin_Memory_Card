const cards = ["Aragorn","Balrog","Bilbo","Boromir","Gandalf","Gollum","Saruman","Witch-king"]

export default function shuffleCards(){
  const shuffledCards = [...cards, ...cards].map((value) =>({
    id: crypto.randomUUID(),
    value: value,
    flipped: false,
    matched: false
    
  }))
  return shuffledCards
}