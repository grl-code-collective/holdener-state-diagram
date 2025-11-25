export const states = {
    NEW: "New",
    READY: "Ready",
    RUNNING: "Running",
    BLOCKED: "Blocked",
    EXIT: "Exit",
  };
  
  export const transitions = {
    Admit: { from: "New", to: "Ready" },
    Dispatch: { from: "Ready", to: "Running" },
    Timeout: { from: "Running", to: "Ready" },
    "Event Wait": { from: "Running", to: "Blocked" },
    "Event Occurs": { from: "Blocked", to: "Ready" },
    Release: { from: "Running", to: "Exit" },
  };
  
  export const isValidTransition = (currentState, action) => {
    const transition = transitions[action];
    return transition && transition.from === currentState;
  };
  