import React from "react";

// Définition du type des props du composant
interface GreetingProps {
  name: string;
}

// Composant fonctionnel typé avec React.FC (Functional Component)
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name} !</div>;
};

export default Greeting;
