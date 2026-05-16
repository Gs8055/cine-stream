const OPENAI_API_KEY =
  import.meta.env.VITE_OPENAI_API_KEY;

export const getMovieFromMood = async (mood) => {
  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content:
                `
Return ONLY ONE movie title.

No explanation.
No punctuation.
No quotes.
No extra words.

Examples:
Interstellar
The Dark Knight
Whiplash
                `,
            },
            {
              role: "user",
              content: mood,
            },
          ],
          temperature: 0.8,
        }),
      }
    );

    const data = await response.json();

    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error(error);
    return null;
  }
};