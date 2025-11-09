import { SlashCommandBuilder } from 'discord.js';
import { addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('report')
  .setDescription('Signaler un problème')
  .addStringOption(option =>
    option.setName('pseudo')
      .setDescription('Pseudo concerné')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('raison')
      .setDescription('Description du problème')
      .setRequired(true));

export async function execute(interaction) {
  const pseudo = interaction.options.getString('pseudo');
  const reason = interaction.options.getString('raison');

  await addLog('report', interaction.user.tag, `Report sur ${pseudo}: ${reason}`);

  await interaction.reply({
    content: `Votre signalement concernant ${pseudo} a été enregistré. Un modérateur va l'examiner.`,
    ephemeral: true
  });
}
