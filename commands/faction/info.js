import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getMembers } from '../../utils/database.js';
import { config } from '../../config.js';

export const data = new SlashCommandBuilder()
  .setName('finfo')
  .setDescription('Afficher les informations de la faction');

export async function execute(interaction) {
  const members = await getMembers();

  const rankCounts = {};
  Object.keys(config.ranks).forEach(rank => {
    rankCounts[rank] = 0;
  });

  members.forEach(member => {
    if (rankCounts[member.rank] !== undefined) {
      rankCounts[member.rank]++;
    }
  });

  const embed = new EmbedBuilder()
    .setColor('#000000')
    .setTitle(`Faction ${config.faction.name}`)
    .setDescription(config.faction.description)
    .addFields(
      { name: 'Date de création', value: config.faction.createdDate, inline: true },
      { name: 'Membres totaux', value: members.length.toString(), inline: true },
      { name: 'Serveur', value: config.server.host, inline: true },
      { name: '\u200B', value: '\u200B', inline: false },
      { name: 'Chefs', value: rankCounts.chef.toString(), inline: true },
      { name: 'Co-Chefs', value: rankCounts.coChef.toString(), inline: true },
      { name: 'Modérateurs', value: rankCounts.moderateur.toString(), inline: true },
      { name: 'Membres', value: rankCounts.membre.toString(), inline: true },
      { name: 'Recrues', value: rankCounts.recrue.toString(), inline: true }
    )
    .setTimestamp()
    .setFooter({ text: 'BlackOut - Domination sur Palladium' });

  await interaction.reply({ embeds: [embed] });
}
