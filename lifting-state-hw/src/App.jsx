// src/App.jsx

import { useState } from "react";
import "./App.css";
import BurgerStack from "./components/BurgerStack/BurgerStack";
import IngredientList from "./components/IngredientList/IngredientList";

const availableIngredients = [
  { name: "Kaiser Bun", color: "saddlebrown" },
  { name: "Sesame Bun", color: "sandybrown" },
  { name: "Gluten Free Bun", color: "peru" },
  { name: "Lettuce Wrap", color: "olivedrab" },
  { name: "Beef Patty", color: "#3F250B" },
  { name: "Soy Patty", color: "#3F250B" },
  { name: "Black Bean Patty", color: "#3F250B" },
  { name: "Chicken Patty", color: "burlywood" },
  { name: "Lettuce", color: "lawngreen" },
  { name: "Tomato", color: "tomato" },
  { name: "Bacon", color: "maroon" },
  { name: "Onion", color: "lightyellow" },
  { name: "Cheddar Cheese", color: "#FDE18B" },
  { name: "Swiss Cheese", color: "#F1E1A8" },
];

const App = () => {
  const [stack, setStack] = useState([]);
  const addToBurger = function (currentIngredient) {
    //! new state --> creating a new stack array by adding the current ingredient
    const newStack = [currentIngredient, ...stack];
    //! update with new state
    setStack(newStack);
  };
  const removeFromBurger = function (currentIngredient) {
    //! new state --> copy the current stack array and mutating this new copy using the splice method
    const newStack = [...stack];
    newStack.splice(currentIngredient, 1);
    //! update with new state
    setStack(newStack);
  };
  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList
          ingredients={availableIngredients}
          addToBurger={addToBurger}
        />
        <BurgerStack stacks={stack} removeFromBurger={removeFromBurger} />
      </section>
    </main>
  );
};

export default App;
