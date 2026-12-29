// Keys come from frontend/.env, which is never committed
export const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY || "";
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

// Voice ID for ElevenLabs
export const ELEVENLABS_VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel

// Other constants
export const INITIAL_POINTS = 150;
export const CHALLENGE_DURATION = 180; // 3 minutes in seconds