import { useState, useEffect } from 'react';

export interface LanyardResponse {
  data: {
    discord_status: 'online' | 'idle' | 'dnd' | 'offline';
    activities: {
      name: string;
      details: string;
      state: string;
      assets?: {
        large_image: string;
        large_text: string;
      };
    }[];
    discord_user: {
      username: string;
      discriminator: string;
      avatar: string;
      id: string;
    };
  };
}

export function useLanyard(userId: string) {
  const [presence, setPresence] = useState<LanyardResponse['data'] | null>(null);

  useEffect(() => {
    const fetchPresence = async () => {
      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
        const json: LanyardResponse = await res.json();
        setPresence(json.data);
      } catch (err) {
        console.error('Lanyard fetch error:', err);
      }
    };

    fetchPresence();
    const interval = setInterval(fetchPresence, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, [userId]);

  return presence;
}
