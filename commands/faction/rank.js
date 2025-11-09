import { SlashCommandBuilder } from 'discord.js';
import { updateMemberRank, addLog } from '../../utils/database.js';
import { isAdmin } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('frank')
  .setDescription('Changer le rang d\'un membre')
  .addStringOption(option =>
    option.setName('pseudo')
      .setDescription('Pseudo Minecraft du joueur')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('rang')
      .setDescription('Nouveau rang')
      .setRequired(true)
      .addChoices(
        { name: 'Recrue', value: 'recrue' },
        { name: 'Membre', value: 'membre' },
        { name: 'Modérateur', value: 'moderateur' },
        { name: 'Co-Chef', value: 'coChef' },
        { name: 'Chef', value: 'chef' }
      ));

export async function execute(interaction) {
  if (!isAdmin(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  const pseudo = interaction.options.getString('pseudo');
  const rank = interaction.options.getString('rang');

  const success = await updateMemberRank(pseudo, rank);

  if (!success) {
    return interaction.reply({ content: `${pseudo} n'est pas membre de la faction ou erreur lors de la mise à jour.`, ephemeral: true });
  }

  await addLog('faction_rank', interaction.user.tag, `Rang de ${pseudo} changé en ${rank}`);
  await interaction.reply({ content: `Le rang de ${pseudo} a été mis à jour: ${rank}.` });
}
