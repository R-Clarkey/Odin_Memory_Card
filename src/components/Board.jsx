import React from "react";
import Card from "./Card";

export default function Board({cards, onFlip}){
    return(
        <div id="board">
            {cards.map((card) =>(
                <Card key={card.id} card={card} onFlip={onFlip}/>
            ))}
        </div>
    )
}