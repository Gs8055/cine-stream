import { useState } from "react";
import { getMovieFromMood } from "../api/ai";
import { searchMovies } from "../api/tmdb";

const MoodMatcher = ({ setMovies }) => {
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);

  const handleMoodSearch = async () => {
    if (!mood.trim()) return;

    try {
      setLoading(true);

      // Step 1: AI generates title
      const movieTitle =
        await getMovieFromMood(mood);

      // Step 2: TMDB searches title
      const results =
        await searchMovies(movieTitle);

      // Step 3: Render
      setMovies(results.results);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mood-box">
      <input
        type="text"
        placeholder="Describe your mood..."
        value={mood}
        onChange={(e) =>
          setMood(e.target.value)
        }
      />

      <button onClick={handleMoodSearch}>
        {loading
          ? "Thinking..."
          : "Find Movie"}
      </button>
    </div>
  );
};

export default MoodMatcher;