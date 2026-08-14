import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import Rules from "./Rules";
import "./GamePlay.css";
import "./StartGame.css";
import RollDice from "./RollDice";
import { useState } from "react";

const GamePlay = () =>{
      const [score, setScore] = useState(0);
      const [selectedNumber, setSelectedNumber] = useState();
      const [currDice, setCurrDice] = useState(1);
      const [error, setError] = useState("");
      const [showRules, setShowRules] = useState(false);

      const generateRandomNumber = (min, max) => {
            return Math.floor(Math.random() * (max-min) + min);
      };

      const resetScore =()=>{
            setScore(0);
      };

      const rollDice = () => {
            if(!selectedNumber) {
                  setError("You have not selected any number");
                  return;
            }

            const randomNumber = generateRandomNumber(1,7);
            setCurrDice((prev) => randomNumber);


            if(selectedNumber == randomNumber){
                  setScore((prev) => prev + randomNumber);
            }else{
                  setScore((prev)=> prev -2);
            }

            setSelectedNumber(undefined);
      };

      return (
            <div className="main">
                <div className="top_section">
                   <TotalScore score={score}/>
                   <NumberSelector error={error} setError={setError} selectedNumber={selectedNumber}
                   setSelectedNumber={setSelectedNumber}
                   />

                </div>
                 <RollDice currDice={currDice}
                 rollDice={rollDice}
                 />
                 <div className="btn1">
                   <button onClick={resetScore}>Reset</button>
                 </div>
                 <div className=" btns">
                    <button onClick={()=>setShowRules((prev) => !prev)}>
                        {showRules ? "Hide" : "Show"} Rules</button>
                 </div>

                 {showRules && <Rules/>}
                 
            </div>
            
            
      )
};

export default GamePlay;