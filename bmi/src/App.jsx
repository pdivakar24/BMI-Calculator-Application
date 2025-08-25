

import { useState } from 'react'
import './App.css'

function App() {
 const [height ,setHeight]=useState("");
 const [weight ,setWeight]=useState("");
 const [bmi ,setBmi]=useState(null);
 const [bmistatus ,setBmiStatus]=useState("");

const calculatebmi =()=>{
  if (height && weight){
    const heightInMeters =height /100;
    const bmiValue =weight /(heightInMeters* heightInMeters);
    setBmi(bmiValue.toFixed(2));

    if(bmiValue<18.5){
      setBmiStatus("Under Weight");
    } else if (bmiValue >= 18.5 && bmiValue<24.9){
      setBmiStatus("Normal Weight");
    } else if(bmiValue >=25 && bmiValue<29.9){
      setBmiStatus("Overweight");
    }else{
    setBmiStatus("Obese")
  }

  }
  
  else{
    setBmi(null);
    setBmiStatus("");
  }
}


const clearbmi =()=>{
   setHeight("");
   setWeight("");
   setBmi(null);
    setBmiStatus("");
}

  return (
    <>
      <div className='bmi-calculator'>
      <div className="box"></div>
    <div className="data">
      <h1>BMI Calcluator</h1>
      <div className="input-container">


        <label htmlFor="height">Height (cm):</label>
        <input type="text"  id="height" value={height}
        onChange={(e)=> setHeight(e.target.value)} />



      </div>
      <div className="input-container">

        <label htmlFor="weight">Weight (kg):</label>
        <input type="text"  id="weight" value={weight} 
        onChange={(e)=> setWeight(e.target.value)}/>

      </div>
      <button onClick={calculatebmi}>Calculate BMI</button>
      <button onClick={clearbmi}>Clear All</button>
     { bmi!== null && <div className="result">
        <p>Your BMi is : {bmi}</p>
        <p>Status : {bmistatus}</p>
      </div>}
    </div>

      </div>
      

    </>
  )
}

export default App
