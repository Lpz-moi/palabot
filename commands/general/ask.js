import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('ask')
  .setDescription('Demander une ressource à la faction')
  .addStringOption(option =>
    option.setName('ressource')
      .setDescription('Ressource demandée')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('quantite')
      .setDescription('Quantité demandée')
      .setRequired(true)
      .setMinValue(1));

export async function execute(interaction) {
  const resource = interaction.options.getString('ressource');
  const quantity = interaction.options.getInteger('quantite');

  const embed = new EmbedBuilder()
    .setColor('#FFA500')
    .setTitle('Demande de ressource')
    .setDescription(`${interaction.user} a besoin de ressources`)
    .addFields(
      { name: 'Ressource', value: resource, inline: true },
      { name: 'Quantité', value: quantity.toString(), inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'Contactez ce membre si vous pouvez aider' });

  await addLog('ask', interaction.user.tag, `Demande: ${quantity} ${resource}`);
  await interaction.reply({ embeds: [embed] });
}
