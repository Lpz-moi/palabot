import { ActivityType } from 'discord.js';

export const name = 'ready';
export const once = true;

export async function execute(client) {
  console.log(`Bot connecté en tant que ${client.user.tag}`);
  console.log(`Serveurs: ${client.guilds.cache.size}`);
  console.log(`Membres: ${client.guilds.cache.reduce((acc, guild) => acc + guild.memberCount, 0)}`);

  client.user.setPresence({
    activities: [{
      name: 'la faction BlackOut',
      type: ActivityType.Watching
    }],
    status: 'online'
  });

  console.log('Bot prêt et opérationnel');
}
