
import { useState } from "react";
import './App.css'
import PersonCard from './components/PersonCard'
import Button from "./components/Button.jsx";
import FavoriteColor from "./components/FavoriteColor.jsx";

function App() {
  const [clickMessage, setClickMessage] = useState("");
  
    // This function will run when the first button is clicked
    function handleClick() {
      console.log("Button clicked!");
      setClickMessage("You clicked the first button!");
    }
  
    // Second button handler to show reuse
    function handleSecondClick() {
      console.log("Second button clicked!");
      setClickMessage("You clicked the second button!");
    }
  
  return (
    
 <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Components Practice</h1>

      {/* PersonCard Components */}
      <h2>People</h2>
      <PersonCard
        name="Alice Wonderland"
        age={25}
        occupation="Explorer"
      />
      <PersonCard
        name="Bob Builder"
        age={32}
        occupation="Engineer"
      />
      <PersonCard
        name="Carla Coder"
        age={28}
        occupation="Software Developer"
      />

      <hr />

      {/* Button Components */}
      <h2>Buttons</h2>
      <p>{clickMessage}</p>

      {/* First button */}
      <Button text="Click Me!" onClick={handleClick} />

      {/* Second button with different text + function */}
      <Button text="Click Me Too!" onClick={handleSecondClick} />

      <hr />

      {/* Custom component of your choice, reused */}
      <h2>Favorite Colors</h2>
      <FavoriteColor name="Alice" color="Blue" />
      <FavoriteColor name="Bob" color="Green" />
      <FavoriteColor name="Carla" color="Purple" />
    </div>
  );
}

export default App;
