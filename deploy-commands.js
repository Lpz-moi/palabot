import { REST, Routes } from 'discord.js';
import { config as dotenvConfig } from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenvConfig();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const commands = [];
const commandFolders = ['moderation', 'faction', 'stock', 'general'];

async function loadCommands() {
  for (const folder of commandFolders) {
    const folderPath = path.join(__dirname, 'commands', folder);
    const commandFiles = await fs.readdir(folderPath);

    for (const file of commandFiles) {
      if (!file.endsWith('.js')) continue;

      const filePath = path.join(folderPath, file);
      const command = await import(`file://${filePath}`);

      if ('data' in command && 'execute' in command) {
        commands.push(command.data.toJSON());
        console.log(`Chargé: ${command.data.name}`);
      }
    }
  }
}

async function deployCommands() {
  try {
    await loadCommands();

    const rest = new REST().setToken(process.env.DISCORD_TOKEN);

    console.log(`Déploiement de ${commands.length} commandes...`);

    const data = await rest.put(
      Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
      { body: commands }
    );

    console.log(`${data.length} commandes déployées avec succès`);
  } catch (error) {
    console.error('Erreur lors du déploiement:', error);
  }
}

deployCommands();
