import React, { Component } from "react";

// Props : vide dans cet exemple
interface CounterProps {}

// State : contient un compteur
interface CounterState {
  count: number;
}

class Counter extends Component<CounterProps, CounterState> {
  // On initialise le state en respectant le type CounterState
  state: CounterState = {
    count: 0
  };

  // Méthode fléchée : 'this' est lié correctement
  increment = (): void => {
    // setState avec nouvelle valeur du compteur
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
