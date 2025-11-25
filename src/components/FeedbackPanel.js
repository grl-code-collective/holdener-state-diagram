import React from "react";

const FeedbackPanel = ({ logs }) => {
  return (
    <div className="feedback-panel">
      <h3>Logs</h3>
      <ul>
        {logs.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
};

export default FeedbackPanel;
