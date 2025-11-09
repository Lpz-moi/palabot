import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getInfractions } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('infractions')
  .setDescription('Voir les infractions d\'un membre')
  .addUserOption(option =>
    option.setName('membre')
      .setDescription('Le membre à vérifier')
      .setRequired(true));

export async function execute(interaction) {
  const target = interaction.options.getUser('membre');
  const infractions = await getInfractions(target.id);

  if (!infractions || infractions.length === 0) {
    return interaction.reply({
      content: `${target.tag} n'a aucune infraction.`,
      ephemeral: true
    });
  }

  const embed = new EmbedBuilder()
    .setColor('#FF0000')
    .setTitle(`Infractions de ${target.tag}`)
    .setDescription(`Total: ${infractions.length} infraction(s)`)
    .setThumbnail(target.displayAvatarURL())
    .setTimestamp();

  infractions.slice(-10).forEach((infraction, index) => {
    const date = new Date(infraction.date).toLocaleDateString('fr-FR');
    embed.addFields({
      name: `${infractions.length - infractions.slice(-10).length + index + 1}. ${infraction.type.toUpperCase()} - ${date}`,
      value: `Raison: ${infraction.reason}`,
      inline: false
    });
  });

  if (infractions.length > 10) {
    embed.setFooter({ text: `Affichage des 10 dernières infractions sur ${infractions.length}` });
  }

  await interaction.reply({ embeds: [embed], ephemeral: true });
}
