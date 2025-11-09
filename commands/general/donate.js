import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('donate')
  .setDescription('Annoncer un don à la faction')
  .addStringOption(option =>
    option.setName('ressource')
      .setDescription('Ressource donnée')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('quantite')
      .setDescription('Quantité donnée')
      .setRequired(true)
      .setMinValue(1));

export async function execute(interaction) {
  const resource = interaction.options.getString('ressource');
  const quantity = interaction.options.getInteger('quantite');

  const embed = new EmbedBuilder()
    .setColor('#00FF00')
    .setTitle('Don à la faction')
    .setDescription(`${interaction.user} a fait un don`)
    .addFields(
      { name: 'Ressource', value: resource, inline: true },
      { name: 'Quantité', value: quantity.toString(), inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'Merci pour votre contribution' });

  await addLog('donate', interaction.user.tag, `Don: ${quantity} ${resource}`);
  await interaction.reply({ embeds: [embed] });
}
