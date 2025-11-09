import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getMembers } from '../../utils/database.js';
import { config } from '../../config.js';

export const data = new SlashCommandBuilder()
  .setName('flist')
  .setDescription('Afficher la liste des membres de la faction');

export async function execute(interaction) {
  const members = await getMembers();

  if (!members || members.length === 0) {
    return interaction.reply({ content: 'Aucun membre dans la faction.', ephemeral: true });
  }

  const membersByRank = {};
  Object.keys(config.ranks).forEach(rank => {
    membersByRank[rank] = [];
  });

  members.forEach(member => {
    if (membersByRank[member.rank]) {
      membersByRank[member.rank].push(member.pseudo);
    } else {
      membersByRank['membre'].push(member.pseudo);
    }
  });

  const embed = new EmbedBuilder()
    .setColor('#000000')
    .setTitle(`Membres de la faction ${config.faction.name}`)
    .setDescription(`Total: ${members.length} membre(s)`)
    .setTimestamp();

  Object.keys(config.ranks).reverse().forEach(rank => {
    if (membersByRank[rank].length > 0) {
      embed.addFields({
        name: `${config.ranks[rank].name} (${membersByRank[rank].length})`,
        value: membersByRank[rank].join(', '),
        inline: false
      });
    }
  });

  await interaction.reply({ embeds: [embed] });
}
