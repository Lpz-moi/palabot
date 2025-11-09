import { config } from '../config.js';
import { addInfraction } from '../utils/database.js';

const userMessages = new Map();

export const name = 'messageCreate';

export async function execute(message) {
  if (message.author.bot) return;

  const userId = message.author.id;
  const now = Date.now();

  if (!userMessages.has(userId)) {
    userMessages.set(userId, []);
  }

  const messages = userMessages.get(userId);
  messages.push(now);

  const recentMessages = messages.filter(
    timestamp => now - timestamp < config.antiSpam.timeWindow
  );
  userMessages.set(userId, recentMessages);

  if (recentMessages.length > config.antiSpam.maxMessages) {
    try {
      await message.delete();
      const member = message.guild.members.cache.get(userId);

      if (member && member.moderatable) {
        await member.timeout(config.antiSpam.muteDuration, 'Anti-spam automatique');
        await addInfraction(userId, 'auto-mute', 'Spam détecté', message.client.user.id);

        const warning = await message.channel.send(
          `${message.author} a été rendu muet pour spam (5 minutes).`
        );

        setTimeout(() => warning.delete().catch(() => {}), 5000);
      }

      userMessages.set(userId, []);
    } catch (error) {
      console.error('Erreur anti-spam:', error);
    }
    return;
  }

  const content = message.content.toLowerCase();

  for (const word of config.forbiddenWords) {
    if (content.includes(word.toLowerCase())) {
      try {
        await message.delete();
        await addInfraction(userId, 'auto-warn', `Langage inapproprié: ${word}`, message.client.user.id);

        const warning = await message.channel.send(
          `${message.author}, attention à votre langage.`
        );

        setTimeout(() => warning.delete().catch(() => {}), 5000);
      } catch (error) {
        console.error('Erreur filtre mots:', error);
      }
      return;
    }
  }

  if (config.forbiddenLinks) {
    const urlRegex = /(https?:\/\/[^\s]+)/gi;
    if (urlRegex.test(content)) {
      const member = message.guild.members.cache.get(userId);
      const canPostLinks = member && (
        member.permissions.has('Administrator') ||
        member.roles.cache.some(role =>
          role.name.toLowerCase().includes('modo') ||
          role.name.toLowerCase().includes('chef')
        )
      );

      if (!canPostLinks) {
        try {
          await message.delete();
          await addInfraction(userId, 'auto-warn', 'Lien non autorisé', message.client.user.id);

          const warning = await message.channel.send(
            `${message.author}, les liens ne sont pas autorisés.`
          );

          setTimeout(() => warning.delete().catch(() => {}), 5000);
        } catch (error) {
          console.error('Erreur filtre liens:', error);
        }
        return;
      }
    }
  }
}
