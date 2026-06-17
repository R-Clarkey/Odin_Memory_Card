import React from "react";

export default function Options({movesMade, pairsFound, handleRestart}){
    return(
        <div id="options">
            <div id="options-title">
                <i className="options-icon"></i>
                Game <br /> Stats
            </div>
            <div className="options-section" id="options-moves">
                <i className="options-icon"></i>
                <div className="options-section-title">Moves</div> 
                {movesMade}
            </div>
            <div className="options-section" id="options-time">
                <i className="options-icon"></i>
                <div className="options-section-title">Time</div>
                {}
            </div>
            <div className="options-section" id="options-pairs">
                <i className="options-icon"></i>
                <div className="options-section-title">Pairs Found</div>
                {pairsFound} / 8
            </div>
            <button id="options-restart" onClick={handleRestart}>
                <i className="options-restart-icon"></i>
                Restart
            </button>
        </div>
    )
}