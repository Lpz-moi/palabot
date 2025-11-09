import { SlashCommandBuilder } from 'discord.js';
import { addMember, addLog } from '../../utils/database.js';
import { isModerator } from '../../utils/permissions.js';

export const data = new SlashCommandBuilder()
  .setName('fadd')
  .setDescription('Ajouter un membre à la faction')
  .addStringOption(option =>
    option.setName('pseudo')
      .setDescription('Pseudo Minecraft du joueur')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('rang')
      .setDescription('Rang du membre')
      .setRequired(false)
      .addChoices(
        { name: 'Recrue', value: 'recrue' },
        { name: 'Membre', value: 'membre' },
        { name: 'Modérateur', value: 'moderateur' },
        { name: 'Co-Chef', value: 'coChef' },
        { name: 'Chef', value: 'chef' }
      ));

export async function execute(interaction) {
  if (!isModerator(interaction.member)) {
    return interaction.reply({ content: 'Vous n\'avez pas la permission d\'utiliser cette commande.', ephemeral: true });
  }

  const pseudo = interaction.options.getString('pseudo');
  const rank = interaction.options.getString('rang') || 'recrue';

  const success = await addMember(pseudo, rank);

  if (!success) {
    return interaction.reply({ content: `${pseudo} est déjà membre de la faction ou erreur lors de l'ajout.`, ephemeral: true });
  }

  await addLog('faction_add', interaction.user.tag, `${pseudo} ajouté avec le rang ${rank}`);
  await interaction.reply({ content: `${pseudo} a été ajouté à la faction BlackOut en tant que ${rank}.` });
}
