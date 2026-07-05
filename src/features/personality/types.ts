/** Union of supported personality identifiers */
export type PersonalityKey = "hitesh_sir" | "piyush_sir";

/** Shape of a single YouTube channel entry */
export interface ChannelInfo {
  name: string;
  handle: string;
  language: string;
  subscribers: string;
  videos: string;
  url: string;
  about: string;
}

/** Shape of a hobby/product entry */
export interface HobbyProduct {
  name: string;
  url: string;
  tag: string;
}

/** Social platform entry */
export interface SocialPlatform {
  platform: string;
  handle: string;
  url: string;
}

/** Full persona data structure */
export interface PersonaData {
  profile: {
    name: string;
    handle: string;
    location: string;
    focus: string[];
    bio: string;
    currentlyBuilding: string[];
    publishingCadence: string;
    totalVideos: string;
    youtubeSubs: string;
    email: string;
    sponsorships: string;
    openToWork: boolean;
    profileImage: string;
  };
  channelDetails: {
    channels: ChannelInfo[];
  };
  about: string;
  hobbyProjects: {
    products: HobbyProduct[];
  };
  socials: {
    twitter: SocialPlatform;
    linkedin: SocialPlatform;
    instagram: SocialPlatform;
    github: SocialPlatform;
    whatsapp: SocialPlatform;
    youtube: Record<string, { channel: string; handle: string; url: string }>;
    contact: { sponsorships: string };
  };
  youtube_intro_Styles: string;
}
