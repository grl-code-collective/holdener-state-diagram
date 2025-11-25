import React from "react";

const Controls = ({ currentState, handleTransition }) => {
  const actions = ["Admit", "Dispatch", "Timeout", "Event Wait", "Event Occurs", "Release"];

  return (
    <div className="controls">
      {actions.map((action) => (
        <button key={action} onClick={() => handleTransition(action)}>
          {action}
        </button>
      ))}
    </div>
  );
};

export default Controls;
