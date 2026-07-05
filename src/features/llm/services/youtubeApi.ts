/** YouTube playlist item */
export interface PlaylistItem {
  id: string;
  title: string;
  description: string;
  videoCount: number;
  publishedAt: string;
  url: string;
}

/** YouTube video item */
export interface VideoItem {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  url: string;
}

/**
 * Resolves a channel name/handle to a YouTube channel ID.
 */
async function resolveChannelId(
  channelName: string,
  apiKey: string
): Promise<string | null> {
  const trimmed = channelName.trim();

  // 1. If it's already a channel ID, return it directly
  if (/^UC[a-zA-Z0-9_-]{22}$/.test(trimmed)) {
    return trimmed;
  }

  // 2. If it's a handle (starts with @), try the channels list endpoint
  if (trimmed.startsWith("@")) {
    try {
      const url = `https://www.googleapis.com/youtube/v3/channels?part=id&handle=${encodeURIComponent(trimmed)}&key=${apiKey}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.items && data.items.length > 0) {
          return data.items[0].id;
        }
      }
    } catch (error) {
      console.error("Error checking channel handle:", error);
    }
  }

  // 3. Fallback: Search for the channel by query
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(trimmed)}&key=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(
        (errData as { error?: { message?: string } }).error?.message ||
          `HTTP ${res.status}`
      );
    }
    const data = await res.json();
    if (data.items && data.items.length > 0) {
      return data.items[0].id.channelId || data.items[0].snippet.channelId;
    }
  } catch (error) {
    console.error("Error searching for channel:", error);
    throw error;
  }

  return null;
}

/**
 * Gets playlists by channel name/handle/ID.
 */
async function getPlaylistBYChannelName(
  channelName: string
): Promise<PlaylistItem[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error("YOUTUBE_API_KEY is not defined in environment variables");
  }

  if (!channelName) {
    throw new Error("channelName parameter is required");
  }

  const channelId = await resolveChannelId(channelName, apiKey);
  if (!channelId) {
    throw new Error(`Could not find channel: "${channelName}"`);
  }

  try {
    const url = `https://www.googleapis.com/youtube/v3/playlists?part=snippet,contentDetails&channelId=${channelId}&maxResults=50&key=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(
        (errData as { error?: { message?: string } }).error?.message ||
          `HTTP ${res.status}`
      );
    }

    const data = await res.json();
    if (!data.items) {
      return [];
    }

    return data.items.map(
      (item: {
        id: string;
        snippet?: { title?: string; description?: string; publishedAt?: string };
        contentDetails?: { itemCount?: number };
      }) => ({
        id: item.id,
        title: item.snippet?.title || "",
        description: item.snippet?.description || "",
        videoCount: item.contentDetails?.itemCount || 0,
        publishedAt: item.snippet?.publishedAt || "",
        url: `https://www.youtube.com/playlist?list=${item.id}`,
      })
    );
  } catch (error) {
    console.error("Error retrieving playlists:", error);
    throw error;
  }
}

/**
 * Gets videos uploaded by a channel.
 */
async function getVideoby(channelName: string): Promise<VideoItem[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error("YOUTUBE_API_KEY is not defined in environment variables");
  }

  if (!channelName) {
    throw new Error("channelName parameter is required");
  }

  const channelId = await resolveChannelId(channelName, apiKey);
  if (!channelId) {
    throw new Error(`Could not find channel: "${channelName}"`);
  }

  // Get the uploads playlist ID
  let uploadsPlaylistId: string;
  try {
    const url = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${channelId}&key=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(
        (errData as { error?: { message?: string } }).error?.message ||
          `HTTP ${res.status}`
      );
    }
    const data = await res.json();
    uploadsPlaylistId =
      data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
    if (!uploadsPlaylistId) {
      throw new Error("Uploads playlist not found for the channel");
    }
  } catch (error) {
    console.error("Error retrieving channel content details:", error);
    throw error;
  }

  // Get videos in the uploads playlist
  try {
    const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${apiKey}`;
    const res = await fetch(url);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(
        (errData as { error?: { message?: string } }).error?.message ||
          `HTTP ${res.status}`
      );
    }

    const data = await res.json();
    if (!data.items) {
      return [];
    }

    return data.items.map(
      (item: {
        snippet?: {
          resourceId?: { videoId?: string };
          title?: string;
          description?: string;
          publishedAt?: string;
        };
      }) => ({
        id: item.snippet?.resourceId?.videoId,
        title: item.snippet?.title || "",
        description: item.snippet?.description || "",
        publishedAt: item.snippet?.publishedAt || "",
        url: `https://www.youtube.com/watch?v=${item.snippet?.resourceId?.videoId}`,
      })
    );
  } catch (error) {
    console.error("Error retrieving videos from uploads playlist:", error);
    throw error;
  }
}

export { getPlaylistBYChannelName, getVideoby };
