import { useState } from "react";


const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];


export default function App() {
 
  const [step, setSteps] = useState(1);
  const[isOpen, setIsOpen] = useState(true);
  const totalSteps = messages.length;
  function handlePrevious() {
    setSteps((s) => s - 1);
  }

  function handleNext() {
    setSteps((s) => s + 1);
  }

  return (
    <>  
    <button className="close" onClick={() => setIsOpen((is) => !is)}>
      {isOpen ? "x" : "open me"}
    </button>  
    {isOpen && (
    <div className="steps">
      <div className="numbers">
        <div className={step === 1 ? "active" : "number"}>1</div>
        <div className={step === 2 ? "active" : "number"}>2</div>
        <div className={step === 3 ? "active" : "number"}>3</div>
      </div>
      <p className="message">
        Step {step}: {messages[step - 1]}
      </p>
      <div className="buttons">
        <button className={step >= totalSteps ? "active" : "button"} onClick={handlePrevious}>
          Previous
        </button>
        <button className={step <= totalSteps - 1 ? "active" : "button"} onClick={handleNext}>
          Next
        </button>
      </div>



    </div>
  )}
    </>

  );
}
