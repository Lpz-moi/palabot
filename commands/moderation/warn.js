import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { addInfraction, addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('warn')
  .setDescription('Avertir un membre')
  .addUserOption(option =>
    option.setName('membre')
      .setDescription('Le membre à avertir')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('raison')
      .setDescription('La raison de l\'avertissement')
      .setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers);

export async function execute(interaction) {
  const target = interaction.options.getUser('membre');
  const reason = interaction.options.getString('raison');

  try {
    await addInfraction(target.id, 'warn', reason, interaction.user.id);
    await addLog('warn', interaction.user.tag, `${target.tag} averti: ${reason}`);

    try {
      await target.send(`Vous avez reçu un avertissement sur le serveur ${interaction.guild.name}.\nRaison: ${reason}`);
    } catch (error) {
      console.log('Impossible d\'envoyer un MP à l\'utilisateur');
    }

    await interaction.reply({
      content: `${target.tag} a reçu un avertissement.\nRaison: ${reason}`,
      ephemeral: false
    });
  } catch (error) {
    console.error('Erreur warn:', error);
    await interaction.reply({ content: 'Erreur lors de l\'avertissement.', ephemeral: true });
  }
}
