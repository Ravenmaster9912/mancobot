const { ActivityType } = require("discord.js")

module.exports = {
    name: "clientReady",
    once: true,

    async execute(client) {
        console.log(`Bot encendido, userTag: ${client.user.tag}`);

        const estados = [{
                name: "Terraria",
                type: ActivityType.Playing,
                status: "online"
            },
            {
                name: "Peak",
                type: ActivityType.Playing,
                status: "online"
            },
            {
                name: "Crunchyroll",
                type: ActivityType.Watching,
                url: "https://www.crunchyroll.com",
                status: "online"
            }
        ];

        let i = 1;

        setInterval(() => {
            const actual = estados[i];

            client.user.setPresence({
                activities: [{
                    name: actual.name,
                    type: actual.type,
                    url: actual.url || undefined
                }],
                status: actual.status
            });
            i = (i + 1) % estados.length;
        }, 60000);
    }
}