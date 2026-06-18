import React from "react";

export default function Card({card, onFlip}){
    const flipped = card.flipped || card.matched
    return(
        <button className={`card${flipped ? " flipped" :""}`} 
        onClick={() => onFlip(card)}>
            <div className="inner">
                <div className="front">
                    ?
                </div>
                <div style={`background-image: url('${card.value}.jpg');`} className="back" >
                    {card.value}
                </div>
            </div>
        </button>
    )
}