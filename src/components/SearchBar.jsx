import { useState } from "react";

export default function SearchBar({ onSearch, disabled }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSearch(text);
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search for a movie, e.g. Inception"
        aria-label="Movie title"
      />
      <button type="submit" disabled={disabled || !text.trim()}>
        Search
      </button>
    </form>
  );
}
