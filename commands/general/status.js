import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { getServerStatus } from '../../utils/serverStatus.js';
import { config } from '../../config.js';

export const data = new SlashCommandBuilder()
  .setName('status')
  .setDescription('Vérifier le statut du serveur Palladium');

export async function execute(interaction) {
  await interaction.deferReply();

  const status = await getServerStatus(config.server.host, config.server.port);

  const embed = new EmbedBuilder()
    .setTitle(`Statut du serveur ${config.server.host}`)
    .setTimestamp();

  if (status.online) {
    embed
      .setColor('#00FF00')
      .setDescription('Le serveur est en ligne')
      .addFields(
        { name: 'Joueurs connectés', value: `${status.players}/${status.maxPlayers}`, inline: true },
        { name: 'Version', value: status.version || 'N/A', inline: true },
        { name: 'Latence', value: `${status.latency}ms`, inline: true }
      );
  } else {
    embed
      .setColor('#FF0000')
      .setDescription('Le serveur semble hors ligne ou inaccessible')
      .addFields(
        { name: 'Statut', value: 'Hors ligne', inline: true }
      );

    if (status.error) {
      embed.addFields({ name: 'Détails', value: status.error, inline: false });
    }
  }

  await interaction.editReply({ embeds: [embed] });
}
