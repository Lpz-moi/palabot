import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { addInfraction, addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('ban')
  .setDescription('Bannir un membre du serveur')
  .addUserOption(option =>
    option.setName('membre')
      .setDescription('Le membre à bannir')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('raison')
      .setDescription('La raison du bannissement')
      .setRequired(false))
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser('membre');
  const reason = interaction.options.getString('raison') || 'Aucune raison fournie';
  const member = interaction.guild.members.cache.get(target.id);

  if (!member) {
    return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
  }

  if (!member.bannable) {
    return interaction.reply({ content: 'Je ne peux pas bannir ce membre.', ephemeral: true });
  }

  try {
    await addInfraction(target.id, 'ban', reason, interaction.user.id);
    await member.ban({ reason });
    await addLog('ban', interaction.user.tag, `${target.tag} banni: ${reason}`);

    await interaction.reply({
      content: `${target.tag} a été banni.\nRaison: ${reason}`,
      ephemeral: false
    });
  } catch (error) {
    console.error('Erreur ban:', error);
    await interaction.reply({ content: 'Erreur lors du bannissement.', ephemeral: true });
  }
}
