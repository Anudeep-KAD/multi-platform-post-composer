import React from "react";

function MediaUploader({ media, setMedia }) {
  const handleFileChange = (e) => {
    setMedia(e.target.files[0]);
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <h3>Upload Media</h3>

      <input
        type="file"
        accept="image/*,video/*"
        onChange={handleFileChange}
      />

      {media && (
        <p>
          Selected File: {media.name}
        </p>
      )}
    </div>
  );
}

export default MediaUploader;