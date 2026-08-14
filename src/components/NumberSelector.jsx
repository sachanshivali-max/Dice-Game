import { useState } from "react";
import "./NumberSelector.css";

const NumberSelector = ({ setError,error, selectedNumber, setSelectedNumber}) => {
      const arrNumber = [1, 2, 3, 4, 5, 6];

      const numberSelectorHandler = (value) => {
         setSelectedNumber(value)
         setError("");
      }

      
      return(
            <div className="mainbox">
                  <p className="error">{error}</p>
                  <div className="flex">
                        {
                        arrNumber.map((value, i)=>(
                              <div className="box" 
                              isSelected = {value == selectedNumber}
                              key={i}
                              onClick = {()=> numberSelectorHandler(value) }
                              style={{
                                    backgroundColor: value === selectedNumber ? "black" : "white",
                                    color: value === selectedNumber ? "white" : "black",
                              }}
                              >{value}
                              </div>
                        ))
                  }
                  </div>
                  <p>Select Number</p>
            </div>
      )
}

export default NumberSelector;