import { SlashCommandBuilder } from 'discord.js';
import { getStock, updateStock, addLog } from '../../utils/database.js';
import { isModerator } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('stockadd')
  .setDescription('Ajouter une ressource au stock')
  .addStringOption(option =>
    option.setName('item')
      .setDescription('Nom de la ressource')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('quantite')
      .setDescription('Quantité à ajouter')
      .setRequired(true)
      .setMinValue(1));

export async function execute(interaction) {
  if (!isModerator(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  const item = interaction.options.getString('item');
  const quantity = interaction.options.getInteger('quantite');

  const stock = await getStock();
  const currentQuantity = stock[item] || 0;
  const newQuantity = currentQuantity + quantity;

  await updateStock(item, newQuantity);
  await addLog('stock_add', interaction.user.tag, `+${quantity} ${item} (total: ${newQuantity})`);

  await interaction.reply({ content: `${quantity} ${item} ajouté(s) au stock. Total: ${newQuantity}` });
}
