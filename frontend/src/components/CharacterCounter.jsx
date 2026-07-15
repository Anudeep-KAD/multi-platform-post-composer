import React from "react";

function CharacterCounter({ count }) {
  return (
    <div className="counter">
      Characters: <strong>{count}</strong>
    </div>
  );
}

export default CharacterCounter;