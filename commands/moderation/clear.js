import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { addLog } from '../../utils/database.js';

export const data = new SlashCommandBuilder()
  .setName('clear')
  .setDescription('Supprimer des messages')
  .addIntegerOption(option =>
    option.setName('nombre')
      .setDescription('Nombre de messages à supprimer (1-100)')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(100))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages);

export async function execute(interaction) {
  const amount = interaction.options.getInteger('nombre');

  try {
    const deleted = await interaction.channel.bulkDelete(amount, true);
    await addLog('clear', interaction.user.tag, `${deleted.size} messages supprimés dans #${interaction.channel.name}`);

    await interaction.reply({
      content: `${deleted.size} message(s) supprimé(s).`,
      ephemeral: true
    });
  } catch (error) {
    console.error('Erreur clear:', error);
    await interaction.reply({
      content: 'Erreur lors de la suppression des messages. Les messages de plus de 14 jours ne peuvent pas être supprimés en masse.',
      ephemeral: true
    });
  }
}
