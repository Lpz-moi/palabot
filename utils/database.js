import fs from 'fs/promises';
import path from 'path';

const dataDir = './data';

export async function readJSON(filename) {
  try {
    const filePath = path.join(dataDir, filename);
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Erreur lecture ${filename}:`, error);
    return null;
  }
}

export async function writeJSON(filename, data) {
  try {
    const filePath = path.join(dataDir, filename);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error(`Erreur écriture ${filename}:`, error);
    return false;
  }
}

export async function addMember(pseudo, rank = 'recrue', discordId = null) {
  const data = await readJSON('members.json');
  if (!data) return false;

  const exists = data.members.find(m => m.pseudo.toLowerCase() === pseudo.toLowerCase());
  if (exists) return false;

  data.members.push({
    pseudo,
    rank,
    discordId,
    joinedAt: new Date().toISOString()
  });

  return await writeJSON('members.json', data);
}

export async function removeMember(pseudo) {
  const data = await readJSON('members.json');
  if (!data) return false;

  const index = data.members.findIndex(m => m.pseudo.toLowerCase() === pseudo.toLowerCase());
  if (index === -1) return false;

  data.members.splice(index, 1);
  return await writeJSON('members.json', data);
}

export async function updateMemberRank(pseudo, rank) {
  const data = await readJSON('members.json');
  if (!data) return false;

  const member = data.members.find(m => m.pseudo.toLowerCase() === pseudo.toLowerCase());
  if (!member) return false;

  member.rank = rank;
  return await writeJSON('members.json', data);
}

export async function getMembers() {
  const data = await readJSON('members.json');
  return data ? data.members : [];
}

export async function addInfraction(userId, type, reason, moderatorId) {
  const data = await readJSON('infractions.json');
  if (!data) return false;

  if (!data.infractions[userId]) {
    data.infractions[userId] = [];
  }

  data.infractions[userId].push({
    type,
    reason,
    moderatorId,
    date: new Date().toISOString()
  });

  return await writeJSON('infractions.json', data);
}

export async function getInfractions(userId) {
  const data = await readJSON('infractions.json');
  return data && data.infractions[userId] ? data.infractions[userId] : [];
}

export async function getStock() {
  const data = await readJSON('stock.json');
  return data ? data.items : {};
}

export async function updateStock(item, quantity) {
  const data = await readJSON('stock.json');
  if (!data) return false;

  data.items[item] = quantity;
  if (quantity <= 0) {
    delete data.items[item];
  }

  return await writeJSON('stock.json', data);
}

export async function addLog(action, user, details) {
  const data = await readJSON('logs.json');
  if (!data) return false;

  data.logs.push({
    action,
    user,
    details,
    timestamp: new Date().toISOString()
  });

  if (data.logs.length > 1000) {
    data.logs = data.logs.slice(-1000);
  }

  return await writeJSON('logs.json', data);
}
