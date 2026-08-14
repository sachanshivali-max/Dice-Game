import styled from "styled-components";
import "./StartGame.css";

const StartGame = ({toggle}) =>{
      return ( 
      <container>
            <div className="img">
                  <img src="dice.png"/>
            </div>
            
            <div className="home">
                  <h1 className="h1">Dice Game</h1>
                  &nbsp;
                  <button className="btn" onClick={toggle}>Play Now</button>
            </div>
      </container>
      
      )
}
export default StartGame;

