import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('suggest')
  .setDescription('Proposer une amélioration')
  .addStringOption(option =>
    option.setName('idee')
      .setDescription('Votre suggestion')
      .setRequired(true));

export async function execute(interaction) {
  const suggestion = interaction.options.getString('idee');

  const embed = new EmbedBuilder()
    .setColor('#0099FF')
    .setTitle('Nouvelle suggestion')
    .setDescription(suggestion)
    .setAuthor({
      name: interaction.user.tag,
      iconURL: interaction.user.displayAvatarURL()
    })
    .setTimestamp();

  await addLog('suggest', interaction.user.tag, `Suggestion: ${suggestion}`);

  const message = await interaction.reply({ embeds: [embed], fetchReply: true });
  await message.react('👍');
  await message.react('👎');
}
