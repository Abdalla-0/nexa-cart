export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.NEXTAUTH_URL ||
  "http://localhost:3000";

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const APP_NAME = "NexaCart";

export const DEFAULT_LIMIT = 4;

export const SEARCH_DELAY = 500;

export const DEMO_EMAIL = "demo@mawtin.com";
export const DEMO_PASSWORD = "Demo@1234";
