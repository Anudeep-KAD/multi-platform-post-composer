import React from "react";

function ValidationMessage({ messages }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Validation</h3>

      {messages.length === 0 ? (
        <p className="warning">
          Select at least one platform.
        </p>
      ) : (
        messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))
      )}
    </div>
  );
}

export default ValidationMessage;