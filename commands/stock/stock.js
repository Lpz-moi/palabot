import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getStock } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('stock')
  .setDescription('Afficher le stock de la faction');

export async function execute(interaction) {
  const stock = await getStock();

  if (!stock || Object.keys(stock).length === 0) {
    return interaction.reply({ content: 'Le stock de la faction est vide.', ephemeral: true });
  }

  const items = Object.entries(stock)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 25);

  const embed = new EmbedBuilder()
    .setColor('#FFD700')
    .setTitle('Stock de la faction BlackOut')
    .setDescription(`${Object.keys(stock).length} type(s) de ressources`)
    .setTimestamp();

  items.forEach(([item, quantity]) => {
    embed.addFields({
      name: item,
      value: `Quantité: ${quantity}`,
      inline: true
    });
  });

  if (Object.keys(stock).length > 25) {
    embed.setFooter({ text: `Affichage de 25 items sur ${Object.keys(stock).length}` });
  }

  await interaction.reply({ embeds: [embed] });
}
