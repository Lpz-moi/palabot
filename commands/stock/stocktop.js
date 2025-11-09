import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getStock } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('stocktop')
  .setDescription('Afficher les 10 ressources les plus stockées');

export async function execute(interaction) {
  const stock = await getStock();

  if (!stock || Object.keys(stock).length === 0) {
    return interaction.reply({ content: 'Le stock de la faction est vide.', ephemeral: true });
  }

  const topItems = Object.entries(stock)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  const embed = new EmbedBuilder()
    .setColor('#FFD700')
    .setTitle('Top 10 des ressources stockées')
    .setDescription('Les ressources les plus abondantes de la faction')
    .setTimestamp();

  topItems.forEach(([item, quantity], index) => {
    const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
    embed.addFields({
      name: `${medal} ${item}`,
      value: `Quantité: ${quantity}`,
      inline: true
    });
  });

  await interaction.reply({ embeds: [embed] });
}
