import React, { useState } from "react";
import PlatformSelector from "./PlatformSelector";
import CharacterCounter from "./CharacterCounter";
import ValidationMessage from "./ValidationMessage";
import MediaUploader from "./MediaUploader";

const limits = {
  Twitter: 280,
  Facebook: 63206,
  Instagram: 2200,
  LinkedIn: 3000,
};

function PostComposer() {
  const [content, setContent] = useState("");
  const [platforms, setPlatforms] = useState([]);
  const [media, setMedia] = useState(null);

  const handlePlatformChange = (platform) => {
    if (platforms.includes(platform)) {
      setPlatforms(platforms.filter((p) => p !== platform));
    } else {
      setPlatforms([...platforms, platform]);
    }
  };

  const messages = platforms.map((platform) => {
    if (content.length > limits[platform]) {
      return `${platform}: Limit Exceeded (${content.length}/${limits[platform]})`;
    }

    return `${platform}: OK (${content.length}/${limits[platform]})`;
  });

  const publishPost = () => {
    alert("Post Published Successfully!");
  };

  return (
    <div className="card">
      <h2>Create New Post</h2>

      <textarea
        placeholder="Write your content here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <PlatformSelector
        selectedPlatforms={platforms}
        onChange={handlePlatformChange}
      />

      <CharacterCounter count={content.length} />

      <ValidationMessage messages={messages} />

      <MediaUploader
        media={media}
        setMedia={setMedia}
      />

      <button onClick={publishPost}>
        Publish Post
      </button>
    </div>
  );
}

export default PostComposer;