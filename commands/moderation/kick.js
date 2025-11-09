import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { addInfraction, addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('kick')
  .setDescription('Expulser un membre du serveur')
  .addUserOption(option =>
    option.setName('membre')
      .setDescription('Le membre à expulser')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('raison')
      .setDescription('La raison de l\'expulsion')
      .setRequired(false))
  .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser('membre');
  const reason = interaction.options.getString('raison') || 'Aucune raison fournie';
  const member = interaction.guild.members.cache.get(target.id);

  if (!member) {
    return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
  }

  if (!member.kickable) {
    return interaction.reply({ content: 'Je ne peux pas expulser ce membre.', ephemeral: true });
  }

  try {
    await addInfraction(target.id, 'kick', reason, interaction.user.id);
    await member.kick(reason);
    await addLog('kick', interaction.user.tag, `${target.tag} expulsé: ${reason}`);

    await interaction.reply({
      content: `${target.tag} a été expulsé.\nRaison: ${reason}`,
      ephemeral: false
    });
  } catch (error) {
    console.error('Erreur kick:', error);
    await interaction.reply({ content: 'Erreur lors de l\'expulsion.', ephemeral: true });
  }
}
