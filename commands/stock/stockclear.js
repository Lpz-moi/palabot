import { SlashCommandBuilder } from 'discord.js';
import { writeJSON, addLog } from '../../utils/database.js';
import { isAdmin } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('stockclear')
  .setDescription('Vider complètement le stock (admin uniquement)');

export async function execute(interaction) {
  if (!isAdmin(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  await writeJSON('stock.json', { items: {} });
  await addLog('stock_clear', interaction.user.tag, 'Stock vidé complètement');

  await interaction.reply({ content: 'Le stock a été entièrement vidé.' });
}
