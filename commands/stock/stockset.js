import { SlashCommandBuilder } from 'discord.js';
import { updateStock, addLog } from '../../utils/database.js';
import { isModerator } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('stockset')
  .setDescription('Définir la quantité exacte d\'une ressource')
  .addStringOption(option =>
    option.setName('item')
      .setDescription('Nom de la ressource')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('quantite')
      .setDescription('Nouvelle quantité')
      .setRequired(true)
      .setMinValue(0));

export async function execute(interaction) {
  if (!isModerator(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  const item = interaction.options.getString('item');
  const quantity = interaction.options.getInteger('quantite');

  await updateStock(item, quantity);
  await addLog('stock_set', interaction.user.tag, `${item} défini à ${quantity}`);

  await interaction.reply({ content: `${item} défini à ${quantity} unité(s).` });
}
