import React from "react";
import Diagram from "./components/Diagram";
import Controls from "./components/Controls";
import FeedbackPanel from "./components/FeedbackPanel";
import { useState } from "react";
import { states, transitions, isValidTransition } from "./utils/transitions";
import './App.css';


const App = () => {
  const [currentState, setCurrentState] = useState(states.NEW);
  const [logs, setLogs] = useState([]);

  const handleTransition = (action) => {
    if (isValidTransition(currentState, action)) {
      const newState = transitions[action].to;
      setCurrentState(newState);
      setLogs((prevLogs) => [
        ...prevLogs,
        `Action: ${action}, State: ${currentState} -> ${newState}`,
      ]);
    } else {
      setLogs((prevLogs) => [
        ...prevLogs,
        `Invalid Action: ${action} from State: ${currentState}`,
      ]);
    }
  };

  return (
    <div className="App">
      {/* Define arrow markers globally */}
      

      <header>
        <h1>Process State Diagram Simulation</h1>
      </header>
      <main>
        <Diagram currentState={currentState} />
        <Controls currentState={currentState} handleTransition={handleTransition} />
        <FeedbackPanel logs={logs} />
      </main>
    </div>
  );
};

export default App;
