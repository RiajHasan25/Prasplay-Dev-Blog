import { useState } from 'react';

// -----------------------------------------------------------------------------
// Small client-side island for lightweight post feedback
// -----------------------------------------------------------------------------
export default function LikeButton() {
  // Keep the counter local to this browser session; no backend is required.
  const [likes, setLikes] = useState(0);

  // Render only this interactive control as a React island.
  return (
    <button
      type="button"
      className="button-secondary"
      onClick={() => setLikes((currentLikes) => currentLikes + 1)}
      aria-label={`Like this article. Current likes: ${likes}`}
    >
      <span aria-hidden="true">♡</span>
      <span>Like</span>
      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent">
        {likes}
      </span>
    </button>
  );
}
