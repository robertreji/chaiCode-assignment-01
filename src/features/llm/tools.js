/**
 * Resolves a channel name/handle to a YouTube channel ID.
 * @param {string} channelName The channel name, handle (starts with @), or channel ID.
 * @param {string} apiKey The YouTube Data API v3 key.
 * @returns {Promise<string|null>} The channel ID or null if not found.
 */
async function resolveChannelId(channelName, apiKey) {
    const trimmed = channelName.trim();

    // 1. If it's already a channel ID, return it directly
    if (/^UC[a-zA-Z0-9_-]{22}$/.test(trimmed)) {
        return trimmed;
    }

    // 2. If it's a handle (starts with @), try the channels list endpoint
    if (trimmed.startsWith('@')) {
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
            throw new Error(errData.error?.message || `HTTP ${res.status}`);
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
 * @param {string} channelName The channel name, handle, or channel ID.
 * @returns {Promise<Array<object>>} A list of simplified playlist objects.
 */
export async function getPlaylistBYChannelName(channelName) {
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
            throw new Error(errData.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        if (!data.items) {
            return [];
        }

        return data.items.map(item => ({
            id: item.id,
            title: item.snippet?.title || "",
            description: item.snippet?.description || "",
            videoCount: item.contentDetails?.itemCount || 0,
            publishedAt: item.snippet?.publishedAt || "",
            url: `https://www.youtube.com/playlist?list=${item.id}`
        }));
    } catch (error) {
        console.error("Error retrieving playlists:", error);
        throw error;
    }
}

/**
 * Gets videos uploaded by a channel.
 * @param {string} channelName The channel name, handle, or channel ID.
 * @returns {Promise<Array<object>>} A list of simplified video objects.
 */
export async function getVideoby(channelName) {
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
    let uploadsPlaylistId;
    try {
        const url = `https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${channelId}&key=${apiKey}`;
        const res = await fetch(url);
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error?.message || `HTTP ${res.status}`);
        }
        const data = await res.json();
        uploadsPlaylistId = data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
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
            throw new Error(errData.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        if (!data.items) {
            return [];
        }

        return data.items.map(item => ({
            id: item.snippet?.resourceId?.videoId,
            title: item.snippet?.title || "",
            description: item.snippet?.description || "",
            publishedAt: item.snippet?.publishedAt || "",
            url: `https://www.youtube.com/watch?v=${item.snippet?.resourceId?.videoId}`
        }));
    } catch (error) {
        console.error("Error retrieving videos from uploads playlist:", error);
        throw error;
    }
}