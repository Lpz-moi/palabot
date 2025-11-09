import { SlashCommandBuilder } from 'discord.js';
import { removeMember, addLog } from '../../utils/database.js';
import { isModerator } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('fremove')
  .setDescription('Retirer un membre de la faction')
  .addStringOption(option =>
    option.setName('pseudo')
      .setDescription('Pseudo Minecraft du joueur')
      .setRequired(true));

export async function execute(interaction) {
  if (!isModerator(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  const pseudo = interaction.options.getString('pseudo');
  const success = await removeMember(pseudo);

  if (!success) {
    return interaction.reply({ content: `${pseudo} n'est pas membre de la faction ou erreur lors de la suppression.`, ephemeral: true });
  }

  await addLog('faction_remove', interaction.user.tag, `${pseudo} retiré de la faction`);
  await interaction.reply({ content: `${pseudo} a été retiré de la faction BlackOut.` });
}
