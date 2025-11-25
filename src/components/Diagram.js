import React from "react";
import "./Diagram.css";

const Diagram = ({ currentState }) => {
  return (
    <div className="diagram-container">
      {/* SVG Definitions for Arrowheads */}
      <svg className="marker-defs">
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="black" />
          </marker>
        </defs>
      </svg>

      {/* States */}
      <div className={`state new ${currentState === "New" ? "active" : ""}`}>
        New
      </div>
      <div className={`state ready ${currentState === "Ready" ? "active" : ""}`}>
        Ready
      </div>
      <div
        className={`state running ${currentState === "Running" ? "active" : ""}`}
      >
        Running
      </div>
      <div className={`state exit ${currentState === "Exit" ? "active" : ""}`}>
        Exit
      </div>
      <div
        className={`state blocked ${currentState === "Blocked" ? "active" : ""}`}
      >
        Blocked
      </div>

      {/* Arrows with Labels */}
      <svg className="diagram-arrows" viewBox="-200 0 1000 400">
        {/* From New to Ready */}
        <line
          x1="-390" y1="80"
          x2="-280" y2="80"
          markerEnd="url(#arrowhead)"
        />
        <text
          x="-335" y="75" 
          fontSize="18"
          textAnchor="middle"
        >
          Admit
        </text>

        {/* From Ready to Running */}
        <line
          x1="-140" y1="60"
          x2="-30" y2="60"
          markerEnd="url(#arrowhead)"
        />
        <text
          x="-85" y="55"
          fontSize="18"
          textAnchor="middle"
        >
          Dispatch
        </text>

        {/* From Running to Exit */}
        <line
          x1="110" y1="80"
          x2="220" y2="80"
          markerEnd="url(#arrowhead)"
        />
        <text
          x="165" y="75"
          fontSize="18"
          textAnchor="middle"
        >
          Release
        </text>

        {/* From Running to Blocked (diagonal) */}
        <line
          x1="20" y1="130"
          x2="-130" y2="290"
          markerEnd="url(#arrowhead)"
        />
        <text
          x="10" y="220"
          fontSize="18"
          textAnchor="middle"
        >
          Event Wait
        </text>

        {/* From Blocked to Ready (vertical) */}
        <line
          x1="-200" y1="265"
          x2="-200" y2="155"
          markerEnd="url(#arrowhead)"
        />
        <text
          x="-260" y="210"
          fontSize="18"
          textAnchor="middle"
        >
          Event occurs
        </text>

        {/* From Running back to Ready (dashed line) */}
        <line
          x1="-10" y1="100"
          x2="-125" y2="100"
          markerEnd="url(#arrowhead)"
          strokeDasharray="5"
        />
        <text
          x="-67" y="120"
          fontSize="18"
          textAnchor="middle"
        >
          Time-out
        </text>
      </svg>
    </div>
  );
};

export default Diagram;
