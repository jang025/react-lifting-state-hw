// src/components/BurgerStack/BurgerStack.jsx

//! Passing down the state variable as props to the child component
//! Passing down function as props to the child component
const BurgerStack = ({ stacks, removeFromBurger }) => {
  return (
    <ul>
      {stacks.map((stack, index) => (
        <li key={index} style={{ backgroundColor: stack.color }}>
          {stack.name}
          <button onClick={() => removeFromBurger(stacks)}>x</button>
        </li>
      ))}
    </ul>
  );
};

export default BurgerStack;
