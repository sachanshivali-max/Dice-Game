import { useState } from "react";
import "./RollDice.css";

const RollDice = ({rollDice, currDice}) =>{
      

      return (
            <div className="diceContainer">
                  <div className="dice" onClick={rollDice}>
                        <img src={`dice_${currDice}.png`} alt="dice 1"/>
                  </div>
                  <p>Click on Dice to roll</p>
            </div>
      )
}

export default RollDice;