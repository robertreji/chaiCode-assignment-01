import type { YTCard } from "../types";

/**
 * Parses a text string for YouTube video and playlist URLs
 * and returns structured card objects for rendering embeds.
 */
export function getYoutubeCards(text: string): YTCard[] {
  const cards: YTCard[] = [];

  // Regular expression for YouTube playlists
  const playlistRegex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/playlist\?list=)([a-zA-Z0-9_-]+)/gi;
  let match;
  while ((match = playlistRegex.exec(text)) !== null) {
    cards.push({ type: "playlist", id: match[1], url: match[0] });
  }

  // Regular expression for YouTube videos (avoid catching the playlist ID as video ID)
  const videoRegex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/gi;
  while ((match = videoRegex.exec(text)) !== null) {
    // Ensure we aren't adding duplicates or capturing things incorrectly
    if (!cards.some((c) => c.id === match![1])) {
      cards.push({ type: "video", id: match[1], url: match[0] });
    }
  }

  return cards;
}
