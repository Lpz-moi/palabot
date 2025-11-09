import { Client, Collection, GatewayIntentBits } from 'discord.js';
import { config as dotenvConfig } from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenvConfig();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration
  ]
});

client.commands = new Collection();

async function loadCommands() {
  const commandFolders = ['moderation', 'faction', 'stock', 'general'];

  for (const folder of commandFolders) {
    const folderPath = path.join(__dirname, 'commands', folder);
    const commandFiles = await fs.readdir(folderPath);

    for (const file of commandFiles) {
      if (!file.endsWith('.js')) continue;

      const filePath = path.join(folderPath, file);
      const command = await import(`file://${filePath}`);

      if ('data' in command && 'execute' in command) {
        client.commands.set(command.data.name, command);
        console.log(`Commande chargée: ${command.data.name}`);
      }
    }
  }
}

async function loadEvents() {
  const eventsPath = path.join(__dirname, 'events');
  const eventFiles = await fs.readdir(eventsPath);

  for (const file of eventFiles) {
    if (!file.endsWith('.js')) continue;

    const filePath = path.join(eventsPath, file);
    const event = await import(`file://${filePath}`);

    if (event.once) {
      client.once(event.name, (...args) => event.execute(...args));
    } else {
      client.on(event.name, (...args) => event.execute(...args));
    }

    console.log(`Événement chargé: ${event.name}`);
  }
}

async function start() {
  try {
    console.log('Démarrage du bot BlackOut...');

    await loadCommands();
    await loadEvents();

    await client.login(process.env.DISCORD_TOKEN);
  } catch (error) {
    console.error('Erreur lors du démarrage:', error);
    process.exit(1);
  }
}

start();

process.on('unhandledRejection', error => {
  console.error('Erreur non gérée:', error);
});
