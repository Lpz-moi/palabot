import { status } from 'minecraft-server-util';

export async function getServerStatus(host, port) {
  try {
    const response = await status(host, port, {
      timeout: 5000,
      enableSRV: true
    });

    return {
      online: true,
      players: response.players.online,
      maxPlayers: response.players.max,
      version: response.version.name,
      latency: response.roundTripLatency
    };
  } catch (error) {
    return {
      online: false,
      error: error.message
    };
  }
}
