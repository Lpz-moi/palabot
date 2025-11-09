import { SlashCommandBuilder } from 'discord.js';
import { getStock, updateStock, addLog } from '../../utils/database.js';
import { isModerator } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('stockremove')
  .setDescription('Retirer une ressource du stock')
  .addStringOption(option =>
    option.setName('item')
      .setDescription('Nom de la ressource')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('quantite')
      .setDescription('Quantité à retirer')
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

  if (currentQuantity < quantity) {
    return interaction.reply({ content: `Stock insuffisant. Actuellement: ${currentQuantity} ${item}`, ephemeral: true });
  }

  const newQuantity = currentQuantity - quantity;
  await updateStock(item, newQuantity);
  await addLog('stock_remove', interaction.user.tag, `-${quantity} ${item} (reste: ${newQuantity})`);

  await interaction.reply({ content: `${quantity} ${item} retiré(s) du stock. Reste: ${newQuantity}` });
}
