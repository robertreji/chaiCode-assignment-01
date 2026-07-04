import 'dotenv/config';
import { getPlaylistBYChannelName, getVideoby } from '../src/features/llm/tools.js';

// Setup Mock Fetch
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url) => {
    console.log(`[Mock Fetch] Intercepted URL: ${url}`);
    
    // Parse URL
    if (url.includes('/channels')) {
        if (url.includes('part=contentDetails') && url.includes('id=UCchiaurcode_id123456789')) {
            return {
                ok: true,
                json: async () => ({
                    items: [{
                        contentDetails: {
                            relatedPlaylists: {
                                uploads: 'UUchiaurcode_uploads_playlist'
                            }
                        }
                    }]
                })
            };
        }
        if (url.includes('handle=%40chaiaurcode')) {
            return {
                ok: true,
                json: async () => ({
                    items: [{ id: 'UCchiaurcode_id123456789' }]
                })
            };
        }
        return {
            ok: true,
            json: async () => ({ items: [] })
        };
    }

    if (url.includes('/search')) {
        if (url.includes('q=chaiaurcode')) {
            return {
                ok: true,
                json: async () => ({
                    items: [{ id: { channelId: 'UCchiaurcode_id123456789' } }]
                })
            };
        }
        return {
            ok: true,
            json: async () => ({ items: [] })
        };
    }

    if (url.includes('/playlists')) {
        if (url.includes('channelId=UCchiaurcode_id123456789')) {
            return {
                ok: true,
                json: async () => ({
                    items: [
                        {
                            id: 'PL123',
                            snippet: {
                                title: 'Next.js Series',
                                description: 'Learn Next.js from scratch',
                                publishedAt: '2026-07-04T00:00:00Z'
                            },
                            contentDetails: {
                                itemCount: 15
                            }
                        },
                        {
                            id: 'PL456',
                            snippet: {
                                title: 'Backend Series',
                                description: 'Learn Backend Development',
                                publishedAt: '2026-06-01T00:00:00Z'
                            },
                            contentDetails: {
                                itemCount: 25
                            }
                        }
                    ]
                })
            };
        }
        return {
            ok: true,
            json: async () => ({ items: [] })
        };
    }

    if (url.includes('/playlistItems')) {
        if (url.includes('playlistId=UUchiaurcode_uploads_playlist')) {
            return {
                ok: true,
                json: async () => ({
                    items: [
                        {
                            snippet: {
                                title: 'Welcome to Chai aur Code',
                                description: 'Introductory video',
                                publishedAt: '2026-07-04T12:00:00Z',
                                resourceId: {
                                    videoId: 'vid123'
                                }
                            }
                        },
                        {
                            snippet: {
                                title: 'Next.js Tutorial #1',
                                description: 'Getting started with Next.js',
                                publishedAt: '2026-07-04T13:00:00Z',
                                resourceId: {
                                    videoId: 'vid456'
                                }
                            }
                        }
                    ]
                })
            };
        }
        return {
            ok: true,
            json: async () => ({ items: [] })
        };
    }

    return {
        ok: false,
        status: 404,
        json: async () => ({ error: { message: 'Not Found' } })
    };
};

async function runTests() {
    // Temporarily set process.env.YOUTUBE_API_KEY for testing purposes
    process.env.YOUTUBE_API_KEY = 'mock_api_key';

    console.log("--- TEST 1: Retrieve playlists by handle (@chaiaurcode) ---");
    try {
        const playlists = await getPlaylistBYChannelName('@chaiaurcode');
        console.log("TEST 1 PASSED!");
        console.dir(playlists, { depth: null });
    } catch (err) {
        console.error("TEST 1 FAILED:", err);
    }

    console.log("\n--- TEST 2: Retrieve videos by channel handle (@chaiaurcode) ---");
    try {
        const videos = await getVideoby('@chaiaurcode');
        console.log("TEST 2 PASSED!");
        console.dir(videos, { depth: null });
    } catch (err) {
        console.error("TEST 2 FAILED:", err);
    }

    console.log("\n--- TEST 3: Retrieve videos by direct channel ID (UCchiaurcode_id123456789) ---");
    try {
        const videos = await getVideoby('UCchiaurcode_id123456789');
        console.log("TEST 3 PASSED!");
        console.dir(videos, { depth: null });
    } catch (err) {
        console.error("TEST 3 FAILED:", err);
    }

    // Restore original fetch
    globalThis.fetch = originalFetch;
}

runTests();
