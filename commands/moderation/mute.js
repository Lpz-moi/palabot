import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { addInfraction, addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('mute')
  .setDescription('Rendre muet un membre')
  .addUserOption(option =>
    option.setName('membre')
      .setDescription('Le membre à rendre muet')
      .setRequired(true))
  .addIntegerOption(option =>
    option.setName('duree')
      .setDescription('Durée en minutes')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(10080))
  .addStringOption(option =>
    option.setName('raison')
      .setDescription('La raison du mute')
      .setRequired(false))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser('membre');
  const duration = interaction.options.getInteger('duree');
  const reason = interaction.options.getString('raison') || 'Aucune raison fournie';
  const member = interaction.guild.members.cache.get(target.id);

  if (!member) {
    return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
  }

  if (!member.moderatable) {
    return interaction.reply({ content: 'Je ne peux pas mute ce membre.', ephemeral: true });
  }

  try {
    const durationMs = duration * 60 * 1000;
    await member.timeout(durationMs, reason);
    await addInfraction(target.id, 'mute', `${duration}min - ${reason}`, interaction.user.id);
    await addLog('mute', interaction.user.tag, `${target.tag} mute pour ${duration}min: ${reason}`);

    await interaction.reply({
      content: `${target.tag} a été rendu muet pour ${duration} minutes.\nRaison: ${reason}`,
      ephemeral: false
    });
  } catch (error) {
    console.error('Erreur mute:', error);
    await interaction.reply({ content: 'Erreur lors du mute.', ephemeral: true });
  }
}
