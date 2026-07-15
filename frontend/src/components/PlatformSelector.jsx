import React from "react";

const platforms = [
  "Twitter",
  "Facebook",
  "Instagram",
  "LinkedIn",
];

function PlatformSelector({ selectedPlatforms, onChange }) {
  return (
    <div className="platforms">
      <h3>Select Platforms</h3>

      {platforms.map((platform) => (
        <div key={platform} className="platform">
          <input
            type="checkbox"
            checked={selectedPlatforms.includes(platform)}
            onChange={() => onChange(platform)}
          />

          <label>{platform}</label>
        </div>
      ))}
    </div>
  );
}

export default PlatformSelector;