export const config = {
  faction: {
    name: "BlackOut",
    createdDate: "2025-01-01",
    description: "Faction dominante sur Palladium Bedrock"
  },
  ranks: {
    chef: { name: "Chef", level: 5 },
    coChef: { name: "Co-Chef", level: 4 },
    moderateur: { name: "Modérateur", level: 3 },
    membre: { name: "Membre", level: 2 },
    recrue: { name: "Recrue", level: 1 }
  },
  server: {
    host: "play.paladium-bedrock.fr",
    port: 19132
  },
  antiSpam: {
    maxMessages: 5,
    timeWindow: 5000,
    muteDuration: 300000
  },
  forbiddenWords: ["insulte1", "insulte2"],
  forbiddenLinks: true
};
