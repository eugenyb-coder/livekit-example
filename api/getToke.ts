const TOKEN_URL = "https://cloud-api.livekit.io/api/sandbox/connection-details";

const API_KEY = process.env.EXPO_PUBLIC_LIVEKIT_API_KEY;
const API_SECRET = process.env.EXPO_PUBLIC_LIVEKIT_API_SECRET;

export const getToken = async (
  room_name?: string,
  participant_name?: string
) => {
  try {
    const response = await fetch(TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Sandbox-ID": "yab-livekit-test-59o75h",
      },
      body: JSON.stringify({
        room_name: room_name ?? participant_name,
        participant_name: participant_name ?? "Anonymous",
      }),
    });
    const data = (await response.json()) as {
      participantToken: string;
      roomName: string;
    };
    return data;
  } catch (error: any) {
    console.error(error.message);
    return null;
  }
};
