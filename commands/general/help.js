import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('help')
  .setDescription('Afficher toutes les commandes disponibles');

export async function execute(interaction) {
  const embed = new EmbedBuilder()
    .setColor('#000000')
    .setTitle('Commandes du bot BlackOut')
    .setDescription('Voici toutes les commandes disponibles')
    .addFields(
      {
        name: 'Modération',
        value: '`/ban` `/kick` `/mute` `/warn` `/infractions` `/clear`',
        inline: false
      },
      {
        name: 'Faction',
        value: '`/fadd` `/fremove` `/flist` `/frank` `/finfo`',
        inline: false
      },
      {
        name: 'Stock',
        value: '`/stock` `/stockadd` `/stockremove` `/stockset` `/stockclear` `/stocksearch` `/stocktop`',
        inline: false
      },
      {
        name: 'Général',
        value: '`/status` `/ask` `/donate` `/report` `/suggest` `/help`',
        inline: false
      }
    )
    .setFooter({ text: 'BlackOut - Bot de gestion de faction' })
    .setTimestamp();

  await interaction.reply({ embeds: [embed], ephemeral: true });
}
