import { SlashCommandBuilder } from 'discord.js';
import { getStock } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('stocksearch')
  .setDescription('Rechercher un item dans le stock')
  .addStringOption(option =>
    option.setName('item')
      .setDescription('Nom de la ressource à rechercher')
      .setRequired(true));

export async function execute(interaction) {
  const searchTerm = interaction.options.getString('item').toLowerCase();
  const stock = await getStock();

  const results = Object.entries(stock)
    .filter(([item]) => item.toLowerCase().includes(searchTerm))
    .map(([item, quantity]) => `${item}: ${quantity}`)
    .join('\n');

  if (!results) {
    return interaction.reply({ content: `Aucune ressource trouvée contenant "${searchTerm}".`, ephemeral: true });
  }

  await interaction.reply({ content: `Résultats de recherche pour "${searchTerm}":\n\n${results}` });
}
