// src/pages/ShortenerPage.jsx
import URLForm from "../components/URLForm";
import URLItem from "../components/URLItem";
import { useState } from "react";
import { loggerMiddleware } from "../utils/loggerMiddleware";

export default function ShortenerPage() {
  const [urls, setUrls] = useState([]);

  const handleAddUrls = (newUrls) => {
    setUrls([...urls, ...newUrls]);
    loggerMiddleware("Shortened URLs Added", newUrls);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>URL Shortener</h2>
      <URLForm onSubmit={handleAddUrls} />
      {urls.map((url, index) => (
        <URLItem key={index} url={url} />
      ))}
    </div>
  );
}
