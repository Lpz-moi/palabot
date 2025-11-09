import { PermissionFlagsBits } from 'discord.js';
import { config } from '../config.js';

export function hasPermission(member, requiredLevel) {
  if (member.permissions.has(PermissionFlagsBits.Administrator)) {
    return true;
  }

  const roles = member.roles.cache;

  if (requiredLevel <= 3) {
    return roles.some(role =>
      role.name.toLowerCase().includes('chef') ||
      role.name.toLowerCase().includes('modo') ||
      role.name.toLowerCase().includes('modérateur')
    );
  }

  if (requiredLevel <= 4) {
    return roles.some(role =>
      role.name.toLowerCase().includes('chef')
    );
  }

  if (requiredLevel === 5) {
    return roles.some(role =>
      role.name.toLowerCase() === 'chef' ||
      role.name.toLowerCase() === 'owner'
    );
  }

  return false;
}

export function isModerator(member) {
  return hasPermission(member, 3);
}

export function isAdmin(member) {
  return hasPermission(member, 4);
}
